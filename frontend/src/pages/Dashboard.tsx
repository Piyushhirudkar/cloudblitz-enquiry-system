import React, { useState, useEffect, useCallback } from 'react';
import { Enquiry, EnquiryStatus, EnquiryStats, User } from '../types';
import {
  fetchEnquiriesApi,
  createEnquiryApi,
  updateEnquiryApi,
  deleteEnquiryApi,
} from '../api/enquiries';
import { fetchUsersApi } from '../api/users';
import { Navbar } from '../components/Navbar';
import { Sidebar } from '../components/Sidebar';
import { EnquiryModal } from '../components/EnquiryModal';
import { Toast, ToastMessage } from '../components/Toast';
import {
  Search,
  Plus,
  Edit2,
  Trash2,
  Eye,
  Inbox,
  Clock,
  CheckCircle2,
  Layers,
  Filter,
  UserCheck,
  RefreshCw,
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [stats, setStats] = useState<EnquiryStats>({ total: 0, new: 0, inProgress: 0, closed: 0 });
  const [activeTab, setActiveTab] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [staffUsers, setStaffUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Modal & Toast states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
  const [viewEnquiry, setViewEnquiry] = useState<Enquiry | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = (type: 'success' | 'error', text: string) => {
    setToast({ id: Date.now().toString(), type, text });
  };

  const loadData = useCallback(async () => {
    try {
      setIsLoading(true);
      const [enquiryData, userData] = await Promise.all([
        fetchEnquiriesApi({ status: activeTab, search: searchQuery }),
        fetchUsersApi().catch(() => ({ users: [] })),
      ]);
      setEnquiries(enquiryData.enquiries);
      setStats(enquiryData.stats);
      setStaffUsers(userData.users);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      showToast('error', 'Failed to load enquiries.');
    } finally {
      setIsLoading(false);
    }
  }, [activeTab, searchQuery]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleCreateOrUpdate = async (formData: any) => {
    if (selectedEnquiry) {
      await updateEnquiryApi(selectedEnquiry._id, formData);
      showToast('success', 'Enquiry updated successfully');
    } else {
      await createEnquiryApi(formData);
      showToast('success', 'New enquiry added successfully');
    }
    loadData();
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this enquiry?')) return;
    try {
      await deleteEnquiryApi(id);
      showToast('success', 'Enquiry deleted successfully');
      loadData();
    } catch (error) {
      showToast('error', 'Failed to delete enquiry');
    }
  };

  const getStatusBadge = (status: EnquiryStatus) => {
    switch (status) {
      case 'New':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-500/10 border border-blue-500/30 text-blue-400">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse"></span>
            New
          </span>
        );
      case 'In Progress':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 border border-amber-500/30 text-amber-400">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
            In Progress
          </span>
        );
      case 'Closed':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            Closed
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <Navbar />

      <div className="flex flex-1">
        <Sidebar
          onOpenAddEnquiry={() => {
            setSelectedEnquiry(null);
            setIsModalOpen(true);
          }}
        />

        <main className="flex-1 p-6 md:p-8 space-y-6 overflow-x-hidden">
          {/* Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-white tracking-tight">Enquiries Dashboard</h1>
              <p className="text-sm text-slate-400">Track, manage and assign incoming customer inquiries</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={loadData}
                className="p-2.5 rounded-xl glass-panel hover:bg-slate-800 text-slate-300 transition"
                title="Refresh Data"
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              </button>
              <button
                onClick={() => {
                  setSelectedEnquiry(null);
                  setIsModalOpen(true);
                }}
                className="md:hidden flex items-center gap-2 bg-blue-600 text-white font-semibold py-2 px-4 rounded-xl text-sm"
              >
                <Plus className="w-4 h-4" /> New Enquiry
              </button>
            </div>
          </div>

          {/* Metric Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Enquiries</p>
                <h3 className="text-2xl font-extrabold text-white mt-1">{stats.total}</h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center">
                <Layers className="w-6 h-6" />
              </div>
            </div>

            <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">New Enquiries</p>
                <h3 className="text-2xl font-extrabold text-blue-400 mt-1">{stats.new}</h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center">
                <Inbox className="w-6 h-6" />
              </div>
            </div>

            <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">In Progress</p>
                <h3 className="text-2xl font-extrabold text-amber-400 mt-1">{stats.inProgress}</h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
                <Clock className="w-6 h-6" />
              </div>
            </div>

            <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Closed</p>
                <h3 className="text-2xl font-extrabold text-emerald-400 mt-1">{stats.closed}</h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
            </div>
          </div>

          {/* Controls Bar: Search & Status Tabs */}
          <div className="glass-panel p-4 rounded-2xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Filter Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
              {['All', 'New', 'In Progress', 'Closed'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                    activeTab === tab
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search customer, email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl glass-input text-sm"
              />
            </div>
          </div>

          {/* Enquiries Table View */}
          <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-900/60 text-xs uppercase tracking-wider text-slate-400 font-semibold">
                    <th className="py-4 px-6">Customer</th>
                    <th className="py-4 px-6">Contact</th>
                    <th className="py-4 px-6">Status</th>
                    <th className="py-4 px-6">Assigned Staff</th>
                    <th className="py-4 px-6">Date Submitted</th>
                    <th className="py-4 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {isLoading ? (
                    <tr>
                      <td colSpan={6} className="py-12 text-center text-slate-400">
                        <div className="inline-block w-8 h-8 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div>
                        <p className="mt-2 text-xs font-medium">Loading enquiries...</p>
                      </td>
                    </tr>
                  ) : enquiries.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-12 text-center text-slate-400">
                        <Filter className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                        <p className="font-semibold text-slate-300">No enquiries found</p>
                        <p className="text-xs text-slate-500">Try adjusting your filters or search query.</p>
                      </td>
                    </tr>
                  ) : (
                    enquiries.map((item) => (
                      <tr key={item._id} className="hover:bg-slate-900/40 transition">
                        <td className="py-4 px-6 font-semibold text-slate-200">
                          <div>{item.customerName}</div>
                          <div className="text-xs text-slate-400 font-normal line-clamp-1 max-w-xs">
                            {item.message}
                          </div>
                        </td>
                        <td className="py-4 px-6 text-slate-300">
                          <div>{item.email}</div>
                          <div className="text-xs text-slate-500">{item.phone}</div>
                        </td>
                        <td className="py-4 px-6">{getStatusBadge(item.status)}</td>
                        <td className="py-4 px-6 text-slate-300">
                          {item.assignedTo ? (
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded-full bg-blue-600/20 border border-blue-500/30 text-blue-400 flex items-center justify-center font-bold text-xs">
                                {item.assignedTo.name.charAt(0)}
                              </div>
                              <span className="text-xs font-medium">{item.assignedTo.name}</span>
                            </div>
                          ) : (
                            <span className="text-xs text-slate-500 italic flex items-center gap-1">
                              <UserCheck className="w-3.5 h-3.5" /> Unassigned
                            </span>
                          )}
                        </td>
                        <td className="py-4 px-6 text-xs text-slate-400">
                          {new Date(item.createdAt).toLocaleDateString(undefined, {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </td>
                        <td className="py-4 px-6 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => setViewEnquiry(item)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-blue-400 hover:bg-slate-800 transition"
                              title="View Details"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => {
                                setSelectedEnquiry(item);
                                setIsModalOpen(true);
                              }}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-amber-400 hover:bg-slate-800 transition"
                              title="Edit Enquiry"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(item._id)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition"
                              title="Delete Enquiry"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      {/* Add / Edit Enquiry Modal */}
      <EnquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleCreateOrUpdate}
        enquiry={selectedEnquiry}
        staffUsers={staffUsers}
      />

      {/* View Enquiry Details Modal */}
      {viewEnquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="w-full max-w-lg glass-panel rounded-2xl border border-slate-800 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold text-white">Enquiry Detail Overview</h3>
              <button
                onClick={() => setViewEnquiry(null)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-sm text-slate-300">
              <div>
                <span className="text-xs uppercase font-semibold text-slate-500 block">Customer Name</span>
                <p className="text-slate-100 font-semibold text-base">{viewEnquiry.customerName}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-xs uppercase font-semibold text-slate-500 block">Email</span>
                  <p className="text-slate-200">{viewEnquiry.email}</p>
                </div>
                <div>
                  <span className="text-xs uppercase font-semibold text-slate-500 block">Phone</span>
                  <p className="text-slate-200">{viewEnquiry.phone}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-xs uppercase font-semibold text-slate-500 block">Status</span>
                  <div className="mt-1">{getStatusBadge(viewEnquiry.status)}</div>
                </div>
                <div>
                  <span className="text-xs uppercase font-semibold text-slate-500 block">Assigned To</span>
                  <p className="text-slate-200 font-medium">
                    {viewEnquiry.assignedTo ? viewEnquiry.assignedTo.name : 'Unassigned'}
                  </p>
                </div>
              </div>

              <div>
                <span className="text-xs uppercase font-semibold text-slate-500 block mb-1">Message Content</span>
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-200 whitespace-pre-wrap leading-relaxed text-sm">
                  {viewEnquiry.message}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-end">
              <button
                onClick={() => setViewEnquiry(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Feedback */}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
};
