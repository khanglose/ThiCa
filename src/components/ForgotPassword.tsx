import React, { useState } from 'react';
import { Mail, ArrowLeft, Send, CheckCircle2 } from 'lucide-react';

interface ForgotPasswordProps {
  onBackToLogin: () => void;
}

export default function ForgotPassword({ onBackToLogin }: ForgotPasswordProps) {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Vui lòng nhập địa chỉ email của bạn.');
      return;
    }
    // Simulate API request
    setIsSubmitted(true);
    setError('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#FAF7F2] p-6 font-sans">
      {/* Subtle background parchment effect */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(#8b5a2b_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="w-full max-w-md bg-white rounded-3xl border border-stone-200/60 p-8 sm:p-10 shadow-xl shadow-stone-900/5 relative z-10 flex flex-col gap-6">
        
        {/* Back header trigger */}
        <button
          onClick={onBackToLogin}
          className="self-start flex items-center gap-1.5 text-stone-400 hover:text-stone-800 text-xs font-semibold transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Quay về trang đăng nhập</span>
        </button>

        {!isSubmitted ? (
          <>
            <div>
              <h2 className="text-2xl font-serif font-bold text-stone-900 mb-2">Quên mật khẩu?</h2>
              <p className="text-xs text-stone-500 leading-relaxed">
                Đừng lo lắng, hãy nhập email đã đăng ký của bạn bên dưới. Chúng tôi sẽ gửi một mã khôi phục kèm theo hướng dẫn để thiết lập lại mật khẩu mới.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {error && (
                <div className="p-3 bg-red-50 text-red-600 rounded-xl text-xs font-semibold border border-red-100">
                  {error}
                </div>
              )}

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-stone-400">Email của bạn</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 w-4.5 h-4.5 text-stone-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="vi-du@email.com"
                    className="w-full h-10 pl-10 pr-4 bg-stone-50 border border-stone-200 focus:border-amber-700/60 focus:bg-white rounded-xl text-xs focus:outline-none transition-all text-stone-800"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-2 h-10 bg-gradient-to-r from-amber-800 to-amber-900 hover:from-amber-900 hover:to-stone-900 text-white rounded-xl text-xs font-bold tracking-wide transition-all shadow-md shadow-amber-900/10 flex items-center justify-center gap-1.5 group"
              >
                <span>Gửi yêu cầu khôi phục</span>
                <Send className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-6 flex flex-col items-center gap-4 animate-in fade-in zoom-in-95 duration-300">
            <div className="w-14 h-14 bg-amber-50 border border-amber-200 rounded-full flex items-center justify-center text-amber-700 shadow-sm">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <h2 className="text-xl font-serif font-bold text-stone-900 mb-1.5">Đã gửi yêu cầu!</h2>
              <p className="text-xs text-stone-500 leading-relaxed max-w-xs mx-auto">
                Một email khôi phục mật khẩu đã được gửi đến địa chỉ <span className="font-semibold text-stone-800">{email}</span>. Vui lòng kiểm tra hộp thư đến và cả thư mục Spam.
              </p>
            </div>

            <button
              onClick={onBackToLogin}
              className="mt-4 px-6 h-9 bg-stone-900 hover:bg-stone-950 text-white rounded-xl text-xs font-semibold tracking-wide transition-all shadow-md"
            >
              Quay lại Đăng nhập
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
