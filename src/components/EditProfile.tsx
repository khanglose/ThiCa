import React, { useState } from 'react';
import { ArrowLeft, Camera, Image as ImageIcon, Sparkles, Check, RefreshCw } from 'lucide-react';
import type { User } from '../poetryTypes';

interface EditProfileProps {
  currentUser: User;
  onSave: (displayName: string, bio: string, avatar: string, coverImage: string) => void;
  onCancel: () => void;
}

export default function EditProfile({ currentUser, onSave, onCancel }: EditProfileProps) {
  const [displayName, setDisplayName] = useState(currentUser.displayName);
  const [bio, setBio] = useState(currentUser.bio || '');
  const [avatar, setAvatar] = useState(currentUser.avatar);
  const [coverImage, setCoverImage] = useState(currentUser.coverImage || '/src/assets/images/poet_cover_ink_wash_1784110470062.jpg');
  
  const [coverThemeName, setCoverThemeName] = useState('Cảm hứng từ nét mực cổ điển');
  const [avatarThemeName, setAvatarThemeName] = useState('Chân dung người thi sĩ');

  // Interactive mock asset switchers
  const mockCovers = [
    { url: '/src/assets/images/poet_cover_ink_wash_1784110470062.jpg', name: 'Cảm hứng từ nét mực cổ điển' },
    { url: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=1200&auto=format&fit=crop', name: 'Hồn Thu Sông Đuống' },
    { url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200&auto=format&fit=crop', name: 'Sương Khói Sapa' },
    { url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop', name: 'Sóng Biển Chiều Vắng' }
  ];

  const mockAvatars = [
    { url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=faces', name: 'Chân dung người thi sĩ' },
    { url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces', name: 'Phong thái nho nhã' },
    { url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces', name: 'Nụ cười lãng mạn' }
  ];

  const handleCycleCover = () => {
    const currentIndex = mockCovers.findIndex(c => c.url === coverImage || c.name === coverThemeName);
    const nextIndex = (currentIndex + 1) % mockCovers.length;
    setCoverImage(mockCovers[nextIndex].url);
    setCoverThemeName(mockCovers[nextIndex].name);
  };

  const handleCycleAvatar = () => {
    const currentIndex = mockAvatars.findIndex(a => a.url === avatar || a.name === avatarThemeName);
    const nextIndex = (currentIndex + 1) % mockAvatars.length;
    setAvatar(mockAvatars[nextIndex].url);
    setAvatarThemeName(mockAvatars[nextIndex].name);
  };

  const handleSave = () => {
    onSave(displayName, bio, avatar, coverImage);
  };

  return (
    <div className="flex-1 bg-[#FAF8F5] overflow-y-auto font-sans min-h-[calc(100vh-4.5rem)] pb-20">
      
      {/* Top sticky navigation bar */}
      <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-stone-200/60 px-4 md:px-8 py-4 flex items-center gap-4">
        <button
          onClick={onCancel}
          className="p-2 hover:bg-stone-100 rounded-full transition-colors cursor-pointer"
          title="Quay lại"
        >
          <ArrowLeft className="w-5 h-5 text-stone-600" />
        </button>
        <div>
          <h1 className="text-lg font-serif font-bold text-stone-900">Chỉnh sửa hồ sơ</h1>
          <p className="text-[10px] text-stone-400 uppercase tracking-widest font-semibold font-mono">Thông tin tác giả</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 mt-6 flex flex-col gap-8">
        
        {/* Visual Settings Card */}
        <div className="bg-white rounded-3xl border border-stone-200/60 shadow-md p-6 flex flex-col gap-6 relative overflow-hidden">
          
          {/* Header Title with background decoration */}
          <div className="flex items-center gap-2 border-b border-stone-100 pb-4">
            <Sparkles className="w-4 h-4 text-amber-700" />
            <h2 className="text-sm font-bold text-stone-800">Diện mạo thi sĩ</h2>
          </div>

          {/* Interactive display of covers & avatar overlays */}
          <div className="relative">
            {/* Mock Cover Preview */}
            <div className="h-44 w-full bg-stone-100 rounded-2xl overflow-hidden border border-stone-200/50 relative group">
              <img
                src={coverImage}
                alt="Bản họa thủy mặc"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-stone-950/20" />
              <button
                onClick={handleCycleCover}
                className="absolute top-3 right-3 p-2 bg-black/60 hover:bg-black/80 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 backdrop-blur-sm border border-white/10 transition-all shadow cursor-pointer active:scale-95"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>Thay ảnh bìa</span>
              </button>
            </div>

            {/* Mock Avatar Preview */}
            <div className="absolute -bottom-10 left-6 group">
              <div className="relative w-20 h-20 rounded-full border-4 border-white shadow-md overflow-hidden bg-stone-100">
                <img
                  src={avatar}
                  alt={displayName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={handleCycleAvatar}
                  className="absolute inset-0 bg-black/40 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer"
                  title="Thay đổi ảnh đại diện"
                >
                  <Camera className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* List of changes styled precisely like the screenshot */}
          <div className="flex flex-col gap-4 mt-8">
            {/* Row: Cover */}
            <div className="flex items-center justify-between p-4 bg-stone-50 rounded-2xl border border-stone-100">
              <div className="flex flex-col gap-0.5">
                <span className="text-[9px] font-bold uppercase tracking-wider text-stone-400">ẢNH BÌA</span>
                <span className="text-xs font-serif italic text-stone-700">{coverThemeName}</span>
              </div>
              <button
                onClick={handleCycleCover}
                className="px-3.5 py-1.5 bg-white hover:bg-stone-100 text-stone-700 border border-stone-200/80 rounded-xl text-[11px] font-semibold flex items-center gap-1 transition-all cursor-pointer shadow-sm active:scale-95"
              >
                <RefreshCw className="w-3 h-3 text-stone-400" />
                Thay đổi
              </button>
            </div>

            {/* Row: Avatar */}
            <div className="flex items-center justify-between p-4 bg-stone-50 rounded-2xl border border-stone-100">
              <div className="flex flex-col gap-0.5">
                <span className="text-[9px] font-bold uppercase tracking-wider text-stone-400">ẢNH ĐẠI DIỆN</span>
                <span className="text-xs font-sans text-stone-700">{avatarThemeName}</span>
              </div>
              <button
                onClick={handleCycleAvatar}
                className="px-3.5 py-1.5 bg-white hover:bg-stone-100 text-stone-700 border border-stone-200/80 rounded-xl text-[11px] font-semibold flex items-center gap-1 transition-all cursor-pointer shadow-sm active:scale-95"
              >
                <RefreshCw className="w-3 h-3 text-stone-400" />
                Thay đổi
              </button>
            </div>
          </div>

        </div>

        {/* Text Settings Form Card */}
        <div className="bg-white rounded-3xl border border-stone-200/60 shadow-md p-6 flex flex-col gap-4">
          <div className="flex items-center gap-2 border-b border-stone-100 pb-3 mb-1">
            <ImageIcon className="w-4 h-4 text-amber-700" />
            <h2 className="text-sm font-bold text-stone-800">Bút danh & Sự nghiệp</h2>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold uppercase tracking-wider text-stone-400">Tên hiển thị (Bút danh)</label>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full h-10 px-4 bg-stone-50 border border-stone-200 focus:border-amber-700/60 focus:bg-white rounded-xl text-xs focus:outline-none transition-all text-stone-800 font-semibold"
              placeholder="Bút danh thi văn của bạn"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold uppercase tracking-wider text-stone-400">Bút ký tiểu sử</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={4}
              className="w-full p-4 bg-stone-50 border border-stone-200 focus:border-amber-700/60 focus:bg-white rounded-2xl text-xs focus:outline-none transition-all text-stone-800 leading-relaxed resize-none font-light"
              placeholder="Chia sẻ một chút về cảm hứng sáng tác của bản thân..."
            />
          </div>
        </div>

        {/* Beautiful Quote blockquote as shown in the mockup screenshot */}
        <div className="bg-[#FAF2E8] border border-amber-900/10 rounded-2xl p-5 text-center flex flex-col items-center gap-2">
          <p className="text-xs font-serif italic text-amber-900 leading-relaxed max-w-md">
            "Tựa như những dòng thơ, hình ảnh của bạn là khởi đầu cho một chương mới."
          </p>
          <div className="w-6 h-[1.5px] bg-amber-800/40" />
          <span className="text-[9px] font-mono tracking-wider text-amber-800/60 uppercase">Thi văn khởi sắc</span>
        </div>

        {/* Actions Button Panel */}
        <div className="flex items-center justify-end gap-3 border-t border-stone-200/50 pt-6">
          <button
            onClick={onCancel}
            className="px-5 py-2.5 border border-stone-200 hover:bg-stone-50 text-stone-700 rounded-xl text-xs font-semibold transition-all cursor-pointer active:scale-95"
          >
            Hủy bỏ
          </button>
          
          <button
            onClick={handleSave}
            className="px-6 py-2.5 bg-gradient-to-r from-amber-800 to-amber-900 hover:from-amber-900 hover:to-stone-900 text-white rounded-xl text-xs font-bold tracking-wide transition-all shadow-md shadow-amber-900/10 flex items-center gap-1.5 cursor-pointer active:scale-95"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Lưu thay đổi</span>
          </button>
        </div>

      </div>

    </div>
  );
}
