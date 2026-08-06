import { Response } from 'express';
import { Enquiry } from '../models/Enquiry';
import { AuthRequest } from '../middlewares/authMiddleware';

export const createEnquiry = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { customerName, email, phone, message, assignedTo } = req.body;

    const enquiry = await Enquiry.create({
      customerName,
      email: email.toLowerCase(),
      phone,
      message,
      assignedTo: assignedTo || null,
      status: 'New',
    });

    const populatedEnquiry = await Enquiry.findById(enquiry._id).populate('assignedTo', 'name email role');

    res.status(201).json({
      message: 'Enquiry created successfully',
      enquiry: populatedEnquiry,
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Failed to create enquiry' });
  }
};

export const getEnquiries = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { status, search, assignedTo, page = 1, limit = 50 } = req.query;

    const filter: any = { isDeleted: false };

    if (status && status !== 'All') {
      filter.status = status;
    }

    if (assignedTo) {
      filter.assignedTo = assignedTo;
    }

    if (search) {
      const searchRegex = new RegExp(String(search), 'i');
      filter.$or = [
        { customerName: searchRegex },
        { email: searchRegex },
        { phone: searchRegex },
        { message: searchRegex },
      ];
    }

    const pageNum = parseInt(String(page), 10) || 1;
    const limitNum = parseInt(String(limit), 10) || 50;
    const skip = (pageNum - 1) * limitNum;

    const [enquiries, total] = await Promise.all([
      Enquiry.find(filter)
        .populate('assignedTo', 'name email role')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNum),
      Enquiry.countDocuments(filter),
    ]);

    // Also gather stats breakdown for dashboard summary cards
    const [totalCount, newCount, inProgressCount, closedCount] = await Promise.all([
      Enquiry.countDocuments({ isDeleted: false }),
      Enquiry.countDocuments({ isDeleted: false, status: 'New' }),
      Enquiry.countDocuments({ isDeleted: false, status: 'In Progress' }),
      Enquiry.countDocuments({ isDeleted: false, status: 'Closed' }),
    ]);

    res.status(200).json({
      enquiries,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum),
      },
      stats: {
        total: totalCount,
        new: newCount,
        inProgress: inProgressCount,
        closed: closedCount,
      },
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Failed to fetch enquiries' });
  }
};

export const getEnquiryById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const enquiry = await Enquiry.findOne({ _id: id, isDeleted: false }).populate('assignedTo', 'name email role');

    if (!enquiry) {
      res.status(404).json({ message: 'Enquiry not found' });
      return;
    }

    res.status(200).json({ enquiry });
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Error fetching enquiry details' });
  }
};

export const updateEnquiry = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const enquiry = await Enquiry.findOne({ _id: id, isDeleted: false });
    if (!enquiry) {
      res.status(404).json({ message: 'Enquiry not found' });
      return;
    }

    if (updateData.customerName) enquiry.customerName = updateData.customerName;
    if (updateData.email) enquiry.email = updateData.email;
    if (updateData.phone) enquiry.phone = updateData.phone;
    if (updateData.message) enquiry.message = updateData.message;
    if (updateData.status) enquiry.status = updateData.status;

    if (updateData.assignedTo !== undefined) {
      enquiry.assignedTo = updateData.assignedTo ? updateData.assignedTo : undefined;
    }

    await enquiry.save();
    const updatedEnquiry = await Enquiry.findById(id).populate('assignedTo', 'name email role');

    res.status(200).json({
      message: 'Enquiry updated successfully',
      enquiry: updatedEnquiry,
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Failed to update enquiry' });
  }
};

export const deleteEnquiry = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const enquiry = await Enquiry.findOne({ _id: id, isDeleted: false });

    if (!enquiry) {
      res.status(404).json({ message: 'Enquiry not found' });
      return;
    }

    enquiry.isDeleted = true;
    await enquiry.save();

    res.status(200).json({ message: 'Enquiry deleted successfully (soft delete)' });
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Failed to delete enquiry' });
  }
};
