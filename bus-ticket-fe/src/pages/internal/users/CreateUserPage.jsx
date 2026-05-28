import React from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import UserForm from '../../../components/user-management/UserForm';
import userManagementApi from '../../../api/userManagementApi';
import { toast } from 'react-hot-toast';

const CreateUserPage = () => {
  const navigate = useNavigate();

  const handleCreate = async (data) => {
    try {
      await userManagementApi.create(data);
      toast.success('Tạo người dùng mới thành công');
      navigate('/internal/admin/users');
    } catch (e) {

      toast.error('Tạo người dùng thất bại');
    }
  };

  return (
    <div className="space-y-6">
      {/* Title block */}
      <div className="space-y-1 select-none">
        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2.5">
          <UserPlus className="w-8 h-8 text-primary" />
          <span>Thêm người dùng</span>
        </h1>
        <p className="text-sm text-gray-500 font-medium leading-relaxed">
          Tạo tài khoản mới cho quản trị viên, nhân viên bán vé, tài xế lái xe hoặc khách hàng.
        </p>
      </div>

      {/* User Form Container */}
      <UserForm onSubmit={handleCreate} />
    </div>
  );
};

export default CreateUserPage;
