import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../../api/auth.api';
import { getApiErrorMessage } from '../../api/axios';
import { useAuthStore } from '../../stores/auth.store';

function LoginPage() {
  const navigate = useNavigate();
  const setSession = useAuthStore((state) => state.setSession);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || password.length < 8) {
      setError('Vui lòng nhập email hợp lệ và mật khẩu tối thiểu 8 ký tự.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await authApi.login({
        email: email.trim(),
        password,
      });
      setSession(response);
      navigate(
        response.user.role === 'TEACHER' ? '/dashboard' : '/student/dashboard',
        { replace: true },
      );
    } catch (err) {
      setError(
        getApiErrorMessage(err, 'Email hoặc mật khẩu không chính xác.'),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-2/3">
      <p className="text-3xl font-bold">Chào mừng trở lại</p>
      <p className="mb-10">Đăng nhập để tiếp tục vào không gian của bạn.</p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5 mt-10">
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <label className="text-sm" htmlFor="login-email">
          Email
          <input
            id="login-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-xl p-2 pr-3 pl-3 mt-2"
            placeholder="ban@example.com"
          />
        </label>

        <label className="text-sm" htmlFor="login-password">
          Mật khẩu
          <input
            id="login-password"
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-xl p-2 pr-3 pl-3 mt-2"
            placeholder="Tối thiểu 8 ký tự"
          />
          <Link
            to="/forgot"
            className="text-red-500 flex items-center justify-end mt-2"
          >
            Quên mật khẩu?
          </Link>
        </label>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-3 bg-blue-600 p-3 rounded-xl text-white cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Đang đăng nhập...' : 'Đăng nhập'}
        </button>
      </form>

      <p className="flex items-center justify-center mt-4 text-sm">
        Bạn chưa có tài khoản?
        <Link to="/register" className="ml-1 text-base hover:text-blue-600">
          Đăng ký ngay
        </Link>
      </p>
    </div>
  );
}

export default LoginPage;
