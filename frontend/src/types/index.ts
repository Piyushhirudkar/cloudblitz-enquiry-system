export type UserRole = 'admin' | 'staff';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt?: string;
  updatedAt?: string;
}

export type EnquiryStatus = 'New' | 'In Progress' | 'Closed';

export interface Enquiry {
  _id: string;
  customerName: string;
  email: string;
  phone: string;
  message: string;
  status: EnquiryStatus;
  assignedTo?: User | null;
  createdAt: string;
  updatedAt: string;
}

export interface EnquiryStats {
  total: number;
  new: number;
  inProgress: number;
  closed: number;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
