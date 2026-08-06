import { Router } from 'express';
import {
  createEnquiry,
  getEnquiries,
  getEnquiryById,
  updateEnquiry,
  deleteEnquiry,
} from '../controllers/enquiryController';
import { validate } from '../middlewares/validate';
import { createEnquirySchema, updateEnquirySchema } from '../schemas/enquirySchema';
import { authenticateJWT } from '../middlewares/authMiddleware';

const router = Router();

// Allow public or authenticated enquiry submission
router.post('/', validate(createEnquirySchema), createEnquiry);

// Authenticated routes for managing enquiries
router.get('/', authenticateJWT, getEnquiries);
router.get('/:id', authenticateJWT, getEnquiryById);
router.put('/:id', authenticateJWT, validate(updateEnquirySchema), updateEnquiry);
router.delete('/:id', authenticateJWT, deleteEnquiry);

export default router;
