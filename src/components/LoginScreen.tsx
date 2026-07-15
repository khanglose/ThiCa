import React, { useState } from 'react';
import { Mail, Lock, Chrome, Facebook, ArrowLeft, ArrowRight, PenTool } from 'lucide-react';

interface LoginScreenProps {
  onLogin: () => void;
  onForgotPassword: () => void;
}

export default function LoginScreen({ onLogin, onForgotPassword }: LoginScreenProps) {
  const [email, setEmail] = useState('thisi@thinhac.vn');
  const [password, setPassword] = useState('••••••••');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Vui lòng điền đầy đủ thông tin');
      return;
    }
    onLogin();
  };

  return (
    <div className="fixed inset-0 z-50 flex bg-stone-50 font-sans">
      
      {/* Left panel - Decorative/Atmospheric (Visible on md and up) */}
      <div className="hidden md:flex md:w-1/2 relative bg-stone-900 overflow-hidden flex-col justify-between p-12 text-white">
        {/* Background Image with ink wash style overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=1200&auto=format&fit=crop"
            alt="Ink wash background"
            className="w-full h-full object-cover opacity-25 filter grayscale contrast-125"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/60 to-transparent" />
        </div>

        {/* Logo and Brand */}
        <div className="relative z-10 flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-amber-700 flex items-center justify-center text-white shadow-md">
            <span className="font-serif font-bold text-lg">TN</span>
          </div>
          <span className="font-serif font-bold text-lg tracking-wider">Thi Nhạc</span>
        </div>

        {/* Big Quote */}
        <div className="relative z-10 my-auto max-w-md">
          <p className="text-3xl font-serif italic leading-relaxed text-stone-100 font-light mb-4">
            "Thi ca là tiếng lòng của nhân thế"
          </p>
          <div className="h-[2px] w-12 bg-amber-600 mb-4" />
          <p className="text-stone-400 text-sm font-sans tracking-wide">
            Nơi tâm hồn tìm thấy nhịp điệu, nơi âm nhạc và văn chương giao hòa làm một.
          </p>
        </div>

        {/* Footer */}
        <div className="relative z-10 text-xs text-stone-500 font-mono">
          © 2026 Thi Nhạc. Bảo lưu mọi quyền tác giả.
        </div>
      </div>

      {/* Right panel - Login form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6 sm:p-12 bg-[#FAF7F2] relative">
        {/* Background parchment effect */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(#8b5a2b_1px,transparent_1px)] [background-size:16px_16px]" />
        
        <div className="w-full max-w-md bg-white rounded-3xl border border-stone-200/60 p-8 sm:p-10 shadow-xl shadow-stone-900/5 relative z-10 flex flex-col gap-6">
          <div className="text-center">
            <h2 className="text-2xl font-serif font-bold text-stone-900 mb-1.5">Chào mừng bạn trở lại</h2>
            <p className="text-xs text-stone-400 font-sans">
              Điền thông tin bên dưới để tiếp tục hành trình thi văn
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {error && (
              <div className="p-3 bg-red-50 text-red-600 rounded-xl text-xs font-semibold border border-red-100">
                {error}
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-stone-400">Email hoặc Số điện thoại</label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 w-4.5 h-4.5 text-stone-400" />
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nhap@email.cua.ban"
                  className="w-full h-10 pl-10 pr-4 bg-stone-50 border border-stone-200 focus:border-amber-700/60 focus:bg-white rounded-xl text-xs focus:outline-none transition-all text-stone-800"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label className="text-[10px] font-bold uppercase tracking-wider text-stone-400">Mật khẩu</label>
                <button
                  type="button"
                  onClick={onForgotPassword}
                  className="text-[10px] font-bold text-amber-800 hover:text-amber-950 transition-colors"
                >
                  Quên mật khẩu?
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 w-4.5 h-4.5 text-stone-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mật khẩu của bạn"
                  className="w-full h-10 pl-10 pr-4 bg-stone-50 border border-stone-200 focus:border-amber-700/60 focus:bg-white rounded-xl text-xs focus:outline-none transition-all text-stone-800"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 h-10 bg-gradient-to-r from-amber-800 to-amber-900 hover:from-amber-900 hover:to-stone-900 text-white rounded-xl text-xs font-bold tracking-wide transition-all shadow-md shadow-amber-900/10 flex items-center justify-center gap-1.5 group"
            >
              <span>Đăng nhập</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </form>

          {/* Social login divider */}
          <div className="flex items-center gap-3 my-1">
            <div className="h-[1px] flex-1 bg-stone-200/80" />
            <span className="text-[10px] text-stone-400 uppercase tracking-widest font-mono select-none">hoặc đăng nhập bằng</span>
            <div className="h-[1px] flex-1 bg-stone-200/80" />
          </div>

          {/* Social button grid */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={onLogin}
              className="h-10 border border-stone-200 hover:bg-stone-50 text-stone-700 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Chrome className="w-4 h-4 text-red-500" />
              <span>Google</span>
            </button>
            <button
              onClick={onLogin}
              className="h-10 border border-stone-200 hover:bg-stone-50 text-stone-700 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Facebook className="w-4.5 h-4.5 text-blue-600" />
              <span>Facebook</span>
            </button>
          </div>

          {/* Register trigger */}
          <div className="text-center text-xs text-stone-500 mt-2">
            Chưa có tài khoản?{' '}
            <button
              onClick={onLogin}
              className="font-semibold text-amber-800 hover:text-amber-950 transition-colors"
            >
              Đăng ký ngay
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
