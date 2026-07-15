import React, { useState } from 'react';
import { PenTool, Bookmark, Award, Users, Edit2, Check, Star, Settings, Calendar, Sparkles } from 'lucide-react';
import type { User, Poem } from '../poetryTypes';

interface ProfileViewProps {
  poet: User;
  isCurrentUser: boolean;
  poems: Poem[];
  onPoemSelect: (id: string) => void;
  onUpdateProfile?: (displayName: string, bio: string) => void;
  onEditProfile?: () => void;
}

export default function ProfileView({
  poet,
  isCurrentUser,
  poems,
  onPoemSelect,
  onUpdateProfile,
  onEditProfile
}: ProfileViewProps) {
  const [activeTab, setActiveTab] = useState<'poems' | 'collections' | 'saved' | 'achievements'>('poems');
  const [isEditing, setIsEditing] = useState(false);
  const [editDisplayName, setEditDisplayName] = useState(poet.displayName);
  const [editBio, setEditBio] = useState(poet.bio || '');

  // Filter poems written by this poet
  const poetPoems = poems.filter(p => p.authorId === poet.id);

  // Filter poems bookmarked by this user (only valid/visible if it's the current user or Mocked)
  const savedPoems = poems.filter(p => p.isBookmarked);

  const handleSaveProfile = () => {
    if (onUpdateProfile) {
      onUpdateProfile(editDisplayName, editBio);
    }
    setIsEditing(false);
  };

  const mockAchievements = [
    { id: 'ach_1', title: 'Thi Sĩ Đầu Đàn', description: 'Đăng tải tác phẩm đạt trên 400 lượt thích', icon: Sparkles, date: '14/12/2026', color: 'from-amber-500 to-amber-700' },
    { id: 'ach_2', title: 'Người Gieo Vần Vàng', description: 'Sáng tác thành công 5 bài thơ thể cổ điển', icon: Award, date: '12/12/2026', color: 'from-orange-500 to-amber-600' },
    { id: 'ach_3', title: 'Trái Tim Đồng Điệu', description: 'Để lại hơn 50 lời bình luận sâu sắc dưới tác phẩm khác', icon: Star, date: '10/12/2026', color: 'from-rose-500 to-red-600' }
  ];

  return (
    <div className="flex-1 overflow-y-auto bg-stone-50/30 font-sans">
      
      {/* Cover Photo */}
      <div className="relative h-60 md:h-72 w-full overflow-hidden bg-stone-100 border-b border-stone-200/50">
        <img
          src={poet.coverImage || '/src/assets/images/poet_cover_ink_wash_1784110470062.jpg'}
          alt="Bản họa thủy mặc"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/40 via-transparent to-transparent" />
      </div>

      {/* Profile Details Container */}
      <div className="max-w-4xl mx-auto px-4 md:px-8 -mt-20 pb-20 relative z-10">
        
        {/* Profile Card Overlay */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-stone-200/60 shadow-lg flex flex-col gap-6">
          
          {/* Avatar and Edit triggers */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex items-end gap-4 relative">
              <img
                src={poet.avatar}
                alt={poet.displayName}
                referrerPolicy="no-referrer"
                className="w-28 h-28 rounded-full border-4 border-white shadow-md object-cover -mt-14"
              />
              {poet.isVerified && (
                <span className="absolute bottom-1 left-20 w-6 h-6 bg-amber-500 rounded-full border-2 border-white flex items-center justify-center text-xs text-white font-bold" title="Thi sĩ chính thức">
                  ✓
                </span>
              )}

              <div className="flex flex-col pb-1">
                <div className="flex items-center gap-1.5">
                  <h2 className="text-xl font-bold text-stone-900">{poet.displayName}</h2>
                </div>
                <span className="text-xs text-stone-400 font-mono">@{poet.username}</span>
              </div>
            </div>

            {/* Profile Action button */}
            <div>
              {isCurrentUser ? (
                isEditing ? (
                  <button
                    onClick={handleSaveProfile}
                    className="px-4 py-2 bg-gradient-to-r from-amber-700 to-amber-800 hover:from-amber-800 hover:to-amber-950 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shadow-md"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Lưu thông tin
                  </button>
                ) : (
                  <button
                    onClick={() => onEditProfile ? onEditProfile() : setIsEditing(true)}
                    className="px-4 py-2 border border-stone-200/80 hover:bg-stone-50 text-stone-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    Sửa trang cá nhân
                  </button>
                )
              ) : (
                <button
                  onClick={() => alert(`Đã theo dõi ${poet.displayName}!`)}
                  className="px-5 py-2 bg-gradient-to-r from-amber-700 to-amber-800 hover:from-amber-800 hover:to-amber-950 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shadow-md"
                >
                  <Users className="w-4 h-4" />
                  Theo dõi thi sĩ
                </button>
              )}
            </div>
          </div>

          {/* Interactive display vs form for profile information */}
          {isEditing ? (
            <div className="flex flex-col gap-4 bg-stone-50 p-4 rounded-2xl border border-stone-200/40">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-stone-400">Tên hiển thị</label>
                <input
                  type="text"
                  value={editDisplayName}
                  onChange={(e) => setEditDisplayName(e.target.value)}
                  className="w-full h-9 px-3 bg-white border border-stone-200 focus:border-amber-700/60 rounded-xl text-xs focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-stone-400">Bút ký tiểu sử</label>
                <textarea
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  rows={2}
                  className="w-full p-3 bg-white border border-stone-200 focus:border-amber-700/60 rounded-xl text-xs focus:outline-none resize-none"
                />
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <p className="text-xs md:text-sm text-stone-600 leading-relaxed font-light font-sans max-w-2xl">
                {poet.bio || 'Chưa thiết lập bút ký cá nhân.'}
              </p>
              <div className="flex items-center gap-1.5 text-[10.5px] text-stone-400">
                <Calendar className="w-3.5 h-3.5" />
                <span>Gia nhập Thi Nhạc từ tháng 7, 2026</span>
              </div>
            </div>
          )}

          {/* Quick Metrics stats */}
          <div className="flex gap-8 border-t border-stone-100 pt-5">
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-semibold text-stone-900 font-mono">
                {poet.followersCount.toLocaleString()}
              </span>
              <span className="text-[10px] text-stone-400 font-semibold tracking-wider uppercase">Người theo dõi</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-semibold text-stone-900 font-mono">
                {poet.followingCount.toLocaleString()}
              </span>
              <span className="text-[10px] text-stone-400 font-semibold tracking-wider uppercase">Đang theo dõi</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-semibold text-stone-900 font-mono">
                {poetPoems.length}
              </span>
              <span className="text-[10px] text-stone-400 font-semibold tracking-wider uppercase">Tác phẩm</span>
            </div>
          </div>

        </div>

        {/* Tab Selections */}
        <div className="flex border-b border-stone-200/60 mt-8 pb-0.5">
          {[
            { id: 'poems', label: 'Tác phẩm' },
            { id: 'collections', label: 'Tuyển tập' },
            { id: 'saved', label: 'Bài đã lưu' },
            { id: 'achievements', label: 'Thành tích' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 md:px-6 py-3 border-b-2 text-xs font-semibold tracking-wide transition-all ${
                activeTab === tab.id
                  ? 'border-amber-800 text-amber-800'
                  : 'border-transparent text-stone-400 hover:text-stone-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Active Tab contents display */}
        <div className="mt-6">
          {/* Poems Tab */}
          {activeTab === 'poems' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {poetPoems.length === 0 ? (
                <div className="col-span-2 py-16 text-center bg-white rounded-2xl border border-stone-100">
                  <p className="text-stone-400 font-serif italic text-sm">Chưa có bài thơ tự sáng tác nào được đăng tải.</p>
                </div>
              ) : (
                poetPoems.map(poem => (
                  <div
                    key={poem.id}
                    onClick={() => onPoemSelect(poem.id)}
                    className="bg-white hover:bg-stone-50 rounded-2xl p-5 border border-stone-200/50 hover:border-amber-900/15 cursor-pointer shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between h-44 group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="px-2 py-0.5 bg-stone-50 border border-stone-200/30 text-stone-500 text-[9px] font-bold rounded">
                          {poem.genre}
                        </span>
                        <span className="text-[9px] text-stone-400 font-mono">
                          {new Date(poem.createdAt).toLocaleDateString('vi-VN')}
                        </span>
                      </div>
                      <h3 className="text-base font-serif font-bold text-stone-800 group-hover:text-amber-800 transition-colors">
                        {poem.title}
                      </h3>
                      <p className="text-xs text-stone-500 font-serif italic line-clamp-2 mt-2 leading-relaxed">
                        {poem.content}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 text-[10.5px] text-stone-400 font-semibold border-t border-stone-100 pt-3">
                      <span>♥ {poem.likesCount} thích</span>
                      <span>💬 {poem.commentsCount} bình luận</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Collections tab */}
          {activeTab === 'collections' && (
            <div className="py-16 text-center bg-white rounded-2xl border border-stone-100">
              <p className="text-stone-400 font-serif italic text-sm">Chưa lập danh sách tuyển tập thơ đặc sắc.</p>
            </div>
          )}

          {/* Bookmarked Poems tab */}
          {activeTab === 'saved' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {savedPoems.length === 0 ? (
                <div className="col-span-2 py-16 text-center bg-white rounded-2xl border border-stone-100">
                  <p className="text-stone-400 font-serif italic text-sm">Chưa có bài viết nào được lưu vào danh sách bảo quản.</p>
                </div>
              ) : (
                savedPoems.map(poem => (
                  <div
                    key={poem.id}
                    onClick={() => onPoemSelect(poem.id)}
                    className="bg-white hover:bg-stone-50 rounded-2xl p-5 border border-stone-200/50 hover:border-amber-900/15 cursor-pointer shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between h-44 group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="px-2 py-0.5 bg-stone-50 border border-stone-200/30 text-stone-500 text-[9px] font-bold rounded">
                          {poem.genre}
                        </span>
                        <div className="flex items-center gap-1">
                          <img
                            src={poem.authorAvatar}
                            alt={poem.authorName}
                            className="w-4.5 h-4.5 rounded-full object-cover"
                          />
                          <span className="text-[10px] font-semibold text-stone-600">{poem.authorName}</span>
                        </div>
                      </div>
                      <h3 className="text-base font-serif font-bold text-stone-800 group-hover:text-amber-800 transition-colors">
                        {poem.title}
                      </h3>
                      <p className="text-xs text-stone-500 font-serif italic line-clamp-2 mt-2 leading-relaxed">
                        {poem.content}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-[10.5px] text-stone-400 font-semibold border-t border-stone-100 pt-3">
                      <span>♥ {poem.likesCount} thích</span>
                      <span className="text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded text-[9.5px]">Đã lưu trữ</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Achievements Tab */}
          {activeTab === 'achievements' && (
            <div className="flex flex-col gap-4">
              {mockAchievements.map(ach => {
                const Icon = ach.icon;
                return (
                  <div key={ach.id} className="bg-white p-5 rounded-2xl border border-stone-200/50 flex gap-4 items-center">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${ach.color} flex items-center justify-center text-white shadow`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold text-stone-800">{ach.title}</h4>
                        <span className="text-[10px] text-stone-400 font-mono font-semibold">{ach.date}</span>
                      </div>
                      <p className="text-xs text-stone-500 font-light mt-0.5 leading-relaxed">{ach.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
