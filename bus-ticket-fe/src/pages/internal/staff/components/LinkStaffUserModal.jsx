import React, { useState, useEffect } from 'react';
import { X, Search, UserCheck } from 'lucide-react';
import userManagementApi from '../../../../api/userManagementApi';
import staffProfileApi from '../../../../api/staffProfileApi';

const LinkStaffUserModal = ({ isOpen, onClose, onLink, staffProfileId }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState('');
  const [linkingUserId, setLinkingUserId] = useState(null);

  // Fetch users ONCE when modal opens
  useEffect(() => {
    if (isOpen) {
      fetchAvailableUsers();
      setSearchQuery('');
      setError('');
      setLinkingUserId(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const fetchAvailableUsers = async () => {
    setLoading(true);
    setError('');
    try {
      // Load all active users to filter on client-side
      const response = await userManagementApi.getAll({ active: true, size: 200 });
      const data = Array.isArray(response) ? response : (response.content || []);
      
      // Load all staff profiles to identify already linked user IDs
      const staffResponse = await staffProfileApi.getAllStaffProfiles({ size: 1000 });
      const staffList = staffResponse?.content || [];
      const linkedUserIds = new Set(staffList.map(s => s.userId).filter(Boolean));

      // Filter only users with STAFF role AND not already linked to Driver AND not linked to another StaffProfile
      const filtered = data.filter(u => {
        const hasStaffRole = u.roles?.some(role => role.name.toUpperCase() === 'STAFF');
        // Exclude driver accounts (some systems might have a flag `driver` or role containing `DRIVER`)
        const isNotDriver = !u.driver && !u.roles?.some(role => role.name.toUpperCase() === 'DRIVER');
        // Exclude users already linked to other staff profiles
        const isNotAlreadyLinked = !linkedUserIds.has(u.id);
        
        return hasStaffRole && isNotDriver && isNotAlreadyLinked;
      });
      
      setUsers(filtered);
    } catch (err) {

      setError('Không thể nạp danh sách tài khoản. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectUser = async (userId) => {
    setLinkingUserId(userId);
    setError('');
    try {
      await onLink(userId);
      onClose();
    } catch (err) {

      if (err.response?.data?.message || err.message) {
        setError(err.response?.data?.message || err.message);
      } else {
        setError('Liên kết tài khoản thất bại. Vui lòng thử lại.');
      }
    } finally {
      setLinkingUserId(null);
    }
  };

  // Safe client-side filtering while typing to avoid N+1 and repeated API triggers
  const filteredUsers = users.filter(user => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      user.email?.toLowerCase().includes(q) ||
      user.fullName?.toLowerCase().includes(q) ||
      user.phone?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/50 select-none">
      <div className="bg-white rounded-2xl max-w-md w-full border border-gray-200 shadow-xl overflow-hidden animate-fade-in relative z-50">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
          <h3 className="text-base font-bold text-gray-800 flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-primary" />
            Liên Kết Tài Khoản
          </h3>
          <button 
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-gray-200 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          
          {error && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold px-4 py-2.5 rounded-xl">
              {error}
            </div>
          )}

          <p className="text-xs text-gray-500 leading-relaxed font-semibold">
            Chọn một tài khoản người dùng có quyền **STAFF** để liên kết với hồ sơ nhân viên này. 
            Tài khoản lái xe hoặc tài khoản đã liên kết với nhân sự khác sẽ bị loại trừ.
          </p>

          {/* Search Input (No API Call on typing) */}
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
            <input
              type="text"
              placeholder="Tìm theo email, tên, số điện thoại..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-gray-300 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white text-gray-900"
            />
          </div>

          {/* Users List */}
          <div className="max-h-60 overflow-y-auto border border-gray-100 rounded-xl divide-y divide-gray-100 bg-gray-50/50">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-10 space-y-2">
                <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                <p className="text-xs font-medium text-gray-400">Đang tìm tài khoản khả dụng...</p>
              </div>
            ) : filteredUsers.length === 0 ? (
              <div className="text-center py-10 text-xs font-semibold text-gray-400">
                {users.length === 0 ? 'Không tìm thấy tài khoản STAFF nào chưa liên kết' : 'Không có kết quả khớp với từ khóa'}
              </div>
            ) : (
              filteredUsers.map(user => (
                <div 
                  key={user.id}
                  className="flex items-center justify-between p-3.5 hover:bg-white transition-colors cursor-pointer group"
                  onClick={() => handleSelectUser(user.id)}
                >
                  <div className="min-w-0 pr-3">
                    <span className="font-bold text-sm text-gray-800 block truncate group-hover:text-primary transition-colors">
                      {user.fullName || 'Tên trống'}
                    </span>
                    <span className="text-[11px] font-medium text-gray-400 font-mono block mt-0.5 truncate">
                      {user.email}
                    </span>
                  </div>
                  <button
                    disabled={linkingUserId !== null}
                    className="shrink-0 bg-primary/10 hover:bg-primary text-primary hover:text-white px-3 py-1.5 rounded-lg text-[11px] font-extrabold transition-all shadow-sm"
                  >
                    {linkingUserId === user.id ? 'Đang lưu...' : 'Chọn'}
                  </button>
                </div>
              ))
            )}
          </div>

        </div>

      </div>
    </div>
  );
};

export default LinkStaffUserModal;
