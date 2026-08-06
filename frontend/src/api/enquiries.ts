import api from './axios';
import { Enquiry, EnquiryStats } from '../types';

export interface FetchEnquiriesParams {
  status?: string;
  search?: string;
  assignedTo?: string;
  page?: number;
  limit?: number;
}

export interface FetchEnquiriesResponse {
  enquiries: Enquiry[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
  stats: EnquiryStats;
}

export const fetchEnquiriesApi = async (params?: FetchEnquiriesParams): Promise<FetchEnquiriesResponse> => {
  const response = await api.get<FetchEnquiriesResponse>('/enquiries', { params });
  return response.data;
};

export const fetchEnquiryByIdApi = async (id: string): Promise<{ enquiry: Enquiry }> => {
  const response = await api.get<{ enquiry: Enquiry }>(`/enquiries/${id}`);
  return response.data;
};

export const createEnquiryApi = async (data: {
  customerName: string;
  email: string;
  phone: string;
  message: string;
  assignedTo?: string | null;
}): Promise<{ enquiry: Enquiry; message: string }> => {
  const response = await api.post<{ enquiry: Enquiry; message: string }>('/enquiries', data);
  return response.data;
};

export const updateEnquiryApi = async (
  id: string,
  data: Partial<{
    customerName: string;
    email: string;
    phone: string;
    message: string;
    status: string;
    assignedTo: string | null;
  }>
): Promise<{ enquiry: Enquiry; message: string }> => {
  const response = await api.put<{ enquiry: Enquiry; message: string }>(`/enquiries/${id}`, data);
  return response.data;
};

export const deleteEnquiryApi = async (id: string): Promise<{ message: string }> => {
  const response = await api.delete<{ message: string }>(`/enquiries/${id}`);
  return response.data;
};
