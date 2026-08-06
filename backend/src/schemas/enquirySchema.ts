import { z } from 'zod';

export const createEnquirySchema = z.object({
  customerName: z.string().min(2, 'Customer name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(5, 'Phone number must be at least 5 digits'),
  message: z.string().min(5, 'Message must be at least 5 characters'),
  assignedTo: z.string().optional().nullable(),
});

export const updateEnquirySchema = z.object({
  customerName: z.string().min(2).optional(),
  email: z.string().email().optional(),
  phone: z.string().min(5).optional(),
  message: z.string().min(5).optional(),
  status: z.enum(['New', 'In Progress', 'Closed']).optional(),
  assignedTo: z.string().optional().nullable(),
});

export type CreateEnquiryInput = z.infer<typeof createEnquirySchema>;
export type UpdateEnquiryInput = z.infer<typeof updateEnquirySchema>;
