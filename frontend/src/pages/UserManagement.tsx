import React, { useState, useEffect, useCallback } from 'react';
import { User } from '../types';
import { fetchUsersApi, createUserApi, updateUserApi, deleteUserApi } from '../api/users';
import { Navbar } from '../components/Navbar';
import { Sidebar } from '../components/Sidebar';
import { UserModal } from '../components/UserModal';
import { Toast, ToastMessage } from '../components/Toast';
import { UserPlus, ShieldCheck, UserCheck, Edit2, Trash2, Users } from 'lucide-react';

export const UserManagement: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = (type: 'success' | 'error', text: string) => {
    setToast({ id: Date.now().toString(), type, text });
  };

  const loadUsers = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await fetchUsersApi();
      setUsers(data.users);
    } catch (error) {
      showToast('error', 'Failed to load user list.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleSaveUser = async (formData: any) => {
    if (selectedUser) {
      const userId = selectedUser.id || (selectedUser as any)._id;
      await updateUserApi(userId, formData);
      showToast('success', 'User updated successfully');
    } else {
      await createUserApi(formData);
      showToast('success', 'User created successfully');
    }
    loadUsers();
  };

  const handleDeleteUser = async (user: User) => {
    const userId = user.id || (user as any)._id;
    if (!window.confirm(`Are you sure you want to delete user ${user.name}?`)) return;

    try {
      await deleteUserApi(userId);
      showToast('success', 'User deleted successfully');
      loadUsers();
    } catch (error) {
      showToast('error', 'Failed to delete user.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <Navbar />

      <div className="flex flex-1">
        <Sidebar onOpenAddEnquiry={() => {}} />

        <main className="flex-1 p-6 md:p-8 space-y-6 overflow-x-hidden">
          {/* Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-white tracking-tight">Team & User Management</h1>
              <p className="text-sm text-slate-400">Manage administrator and staff user accounts</p>
            </div>
            <button
              onClick={() => {
                setSelectedUser(null);
                setIsUserModalOpen(true);
              }}
              className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold py-2.5 px-4 rounded-xl text-sm shadow-lg shadow-purple-600/30 transition hover:scale-[1.02]"
            >
              <UserPlus className="w-4 h-4" /> Add Team Member
            </button>
          </div>

          {/* User List Table */}
          <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-900/60 text-xs uppercase tracking-wider text-slate-400 font-semibold">
                    <th className="py-4 px-6">User</th>
                    <th className="py-4 px-6">Email</th>
                    <th className="py-4 px-6">Role</th>
                    <th className="py-4 px-6">Joined Date</th>
                    <th className="py-4 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {isLoading ? (
                    <tr>
                      <td colSpan={5} className="py-12 text-center text-slate-400">
                        <div className="inline-block w-8 h-8 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin"></div>
                        <p className="mt-2 text-xs font-medium">Loading user accounts...</p>
                      </td>
                    </tr>
                  ) : users.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-12 text-center text-slate-400">
                        <Users className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                        <p className="font-semibold text-slate-300">No users found</p>
                      </td>
                    </tr>
                  ) : (
                    users.map((u) => {
                      const uId = u.id || (u as any)._id;
                      return (
                        <tr key={uId} className="hover:bg-slate-900/40 transition">
                          <td className="py-4 px-6 font-semibold text-slate-200">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-xl bg-purple-600/20 border border-purple-500/30 text-purple-400 flex items-center justify-center font-bold">
                                {u.name.charAt(0).toUpperCase()}
                              </div>
                              <div>{u.name}</div>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-slate-300">{u.email}</td>
                          <td className="py-4 px-6">
                            {u.role === 'admin' ? (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-purple-500/10 border border-purple-500/30 text-purple-400">
                                <ShieldCheck className="w-3.5 h-3.5" /> Admin
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-500/10 border border-blue-500/30 text-blue-400">
                                <UserCheck className="w-3.5 h-3.5" /> Staff
                              </span>
                            )}
                          </td>
                          <td className="py-4 px-6 text-xs text-slate-400">
                            {u.createdAt
                              ? new Date(u.createdAt).toLocaleDateString(undefined, {
                                  month: 'short',
                                  day: 'numeric',
                                  year: 'numeric',
                                })
                              : 'N/A'}
                          </td>
                          <td className="py-4 px-6 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => {
                                  setSelectedUser(u);
                                  setIsUserModalOpen(true);
                                }}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-amber-400 hover:bg-slate-800 transition"
                                title="Edit User"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteUser(u)}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition"
                                title="Delete User"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      {/* User Modal */}
      <UserModal
        isOpen={isUserModalOpen}
        onClose={() => setIsUserModalOpen(false)}
        onSave={handleSaveUser}
        user={selectedUser}
      />

      {/* Toast Feedback */}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
};
