import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../../api/auth.api';
import { getApiErrorMessage } from '../../api/axios';
import { useAuthStore } from '../../stores/auth.store';
import type { UserRole } from '../../types/auth.types';

function RegisterPage() {
  const navigate = useNavigate();
  const setSession = useAuthStore((state) => state.setSession);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<UserRole>('TEACHER');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim()) {
      setError('Vui lòng nhập họ tên.');
      return;
    }

    if (password.length < 8) {
      setError('Mật khẩu phải có tối thiểu 8 ký tự.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Mật khẩu xác nhận không khớp.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await authApi.register({
        fullName: fullName.trim(),
        email: email.trim(),
        password,
        role,
      });
      setSession(response);
      navigate(
        response.user.role === 'TEACHER' ? '/dashboard' : '/student/dashboard',
        { replace: true },
      );
    } catch (err) {
      setError(
        getApiErrorMessage(err, 'Không thể tạo tài khoản. Vui lòng thử lại.'),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-2/3">
      <p className="text-3xl font-bold">Tạo tài khoản EdTech</p>
      <p className="mb-10">Bắt đầu không gian dạy và học của bạn.</p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5 mt-10">
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <label className="text-sm" htmlFor="register-full-name">
          Họ tên
          <input
            id="register-full-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full border rounded-xl p-2 pr-3 pl-3 mt-2"
            placeholder="Nguyễn Văn A"
          />
        </label>

        <label className="text-sm" htmlFor="register-email">
          Email
          <input
            id="register-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-xl p-2 pr-3 pl-3 mt-2"
            placeholder="ban@example.com"
          />
        </label>

        <label className="text-sm" htmlFor="register-password">
          Mật khẩu
          <input
            id="register-password"
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-xl p-2 pr-3 pl-3 mt-2"
            placeholder="Tối thiểu 8 ký tự"
          />
        </label>

        <label className="text-sm" htmlFor="register-confirm-password">
          Xác nhận mật khẩu
          <input
            id="register-confirm-password"
            type="password"
            required
            minLength={8}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full border rounded-xl p-2 pr-3 pl-3 mt-2"
            placeholder="Tối thiểu 8 ký tự"
          />
        </label>

        <div className="text-sm">
          <span>Bạn là?</span>
          <div className="flex w-full items-center gap-3 mt-2">
            <button
              type="button"
              onClick={() => setRole('TEACHER')}
              className={`cursor-pointer p-3 rounded-xl transition-colors ${
                role === 'TEACHER'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              Tôi là Giảng viên
            </button>
            <button
              type="button"
              onClick={() => setRole('STUDENT')}
              className={`cursor-pointer p-3 rounded-xl transition-colors ${
                role === 'STUDENT'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              Tôi là Học sinh
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-3 bg-blue-600 p-3 rounded-xl text-white cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Đang tạo tài khoản...' : 'Tạo tài khoản'}
        </button>
      </form>

      <p className="flex items-center justify-center mt-4 text-sm">
        Bạn đã có tài khoản?
        <Link to="/login" className="ml-1 text-base hover:text-blue-600">
          Đăng nhập
        </Link>
      </p>
    </div>
  );
}

export default RegisterPage;
