import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Mail,
  Lock,
  AlertCircle,
  Loader2,
  ShieldCheck,
  Eye,
  EyeOff,
  Bus,
} from 'lucide-react';

const LoginPage = ({ type = 'customer' }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const returnUrl = searchParams.get('returnUrl') || location.state?.from?.pathname;

  const isCustomer = type === 'customer';
  const brandName = 'Quyền Chuyên Bán Vé Xe';
  const portalName = isCustomer ? 'Cổng Khách Hàng' : 'Cổng Nội Bộ';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const user = await login(email, password);

      // Normalize roles defensively — after AuthContext fix, user.roles is always string[].
      // Guard with Array.isArray() to prevent crash if shape unexpectedly changes.
      const rawRoles = user?.roles;
      const roles = Array.isArray(rawRoles)
        ? rawRoles.map((r) => {
            if (typeof r === 'string') return r;
            return r?.name || r?.code || r?.authority || r?.role || String(r);
          })
        : typeof user?.role === 'string'
        ? [user.role]
        : [];


      if (isCustomer) {
        if (roles.includes('CUSTOMER')) {
          navigate(returnUrl || '/customer');
        } else {
          setError('Tài khoản này không có quyền truy cập cổng khách hàng.');
          logout();
        }
      } else {
        if (roles.some((r) => ['ADMIN', 'STAFF', 'DRIVER'].includes(r))) {
          navigate('/internal');
        } else {
          setError('Tài khoản này không có quyền truy cập cổng nội bộ.');
          logout();
        }
      }
    } catch (err) {

      setError(err.message || 'Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-6xl bg-white rounded-[28px] shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 border border-slate-100">
        {/* Left visual */}
        <div className="relative hidden lg:flex flex-col justify-between bg-[#123C7A] p-10 min-h-[680px] overflow-hidden">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_left,#FFD700,transparent_35%),radial-gradient(circle_at_bottom_right,#ffffff,transparent_30%)]" />

          <div className="relative z-10">
           <div className="flex items-center gap-4 mb-10">
  <div className="bg-white/95 backdrop-blur-md p-3 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.25)] border border-white/30">
    <img
      src="/branding/logo.png"
      alt="Quyền Chuyên Bán Vé Xe"
      className="h-14 w-14 object-contain"
    />
  </div>

  <div>
    <h1 className="text-2xl font-extrabold text-white tracking-wide leading-none">
      Quyền
    </h1>

    <p className="text-sm text-yellow-300 font-semibold tracking-[0.2em] uppercase mt-1">
      Chuyên bán vé xe
    </p>
  </div>
</div>

            <div className="inline-flex items-center gap-2 bg-white/10 text-yellow-300 px-4 py-2 rounded-full text-sm font-semibold backdrop-blur">
              <Bus size={18} />
              Đặt vé xe nhanh chóng, an toàn
            </div>

            <h2 className="mt-8 text-4xl font-extrabold text-white leading-tight">
              Kết nối hành trình,
              <br />
              đặt vé dễ dàng.
            </h2>

            <p className="mt-5 text-blue-100 text-base leading-7 max-w-md">
              Hệ thống hỗ trợ đặt vé online, bán vé tại quầy và quản lý hành khách
              theo thời gian thực.
            </p>
          </div>

          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border border-white/20">
            <img
              src="/branding/bus-login.jpg"
              alt="Xe khách"
              className="h-72 w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A2E6D]/70 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <p className="font-bold text-lg">Chuyến xe của bạn bắt đầu tại đây</p>
              <p className="text-sm text-blue-100 mt-1">
                Tra cứu chuyến, chọn ghế và nhận vé QR nhanh chóng.
              </p>
            </div>
          </div>
        </div>

        {/* Right form */}
        <div className="flex items-center justify-center p-6 sm:p-10 lg:p-14">
          <div className="w-full max-w-md">
            <div className="lg:hidden flex justify-center mb-8">
              <img
                src="/branding/logo.png"
                alt="Quyền Chuyên Bán Vé Xe"
                className="h-20 w-auto object-contain"
              />
            </div>

            <div className="mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0A2E6D]/10 text-[#0A2E6D] text-sm font-bold mb-5">
                {isCustomer ? <Bus size={18} /> : <ShieldCheck size={18} />}
                {portalName}
              </div>

              <h1 className="text-3xl font-extrabold text-slate-900">
                Đăng nhập
              </h1>
              <p className="mt-2 text-slate-500">
                {isCustomer
                  ? 'Đăng nhập để đặt vé và quản lý lịch sử chuyến đi.'
                  : 'Dành cho Admin, Nhân viên và Tài xế.'}
              </p>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-3 text-red-700 text-sm">
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <p>{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-12 pl-12 pr-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#0A2E6D] focus:ring-4 focus:ring-[#0A2E6D]/10 outline-none transition"
                    placeholder="example@gmail.com"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-semibold text-slate-700">
                    Mật khẩu
                  </label>
                  <button
                    type="button"
                    className="text-sm font-semibold text-[#0A2E6D] hover:underline"
                  >
                    Quên mật khẩu?
                  </button>
                </div>

                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full h-12 pl-12 pr-12 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#0A2E6D] focus:ring-4 focus:ring-[#0A2E6D]/10 outline-none transition"
                    placeholder="Nhập mật khẩu"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0A2E6D]"
                    aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-12 rounded-xl bg-[#0A2E6D] hover:bg-[#082653] text-white font-bold shadow-lg shadow-[#0A2E6D]/25 transition active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Đang xử lý...
                  </>
                ) : (
                  'Đăng nhập'
                )}
              </button>
            </form>

            {isCustomer ? (
              <div className="mt-8 text-center">
                <p className="text-slate-600 text-sm">
                  Chưa có tài khoản?{' '}
                  <Link
                    to="/customer/register"
                    className="font-bold text-[#C96B3B] hover:underline"
                  >
                    Đăng ký ngay
                  </Link>
                </p>
              </div>
            ) : (
              <div className="mt-8 text-center">
                <Link
                  to="/customer/login"
                  className="text-slate-500 text-sm hover:text-[#0A2E6D] hover:underline"
                >
                  ← Quay lại cổng khách hàng
                </Link>
              </div>
            )}

            <p className="mt-8 text-center text-xs text-slate-400">
              © 2026 Quyền Chuyên Bán Vé Xe. Bảo mật và tiện lợi.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
