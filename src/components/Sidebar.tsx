import React from 'react';
import { Home, Compass, Bookmark, Bell, Shield, PenTool, Award, Users, BookOpen, LogOut } from 'lucide-react';
import type { User } from '../poetryTypes';

interface SidebarProps {
  currentScreen: string;
  onScreenChange: (screen: string) => void;
  currentUser: User;
  unreadCount: number;
  onLogout?: () => void;
}

export default function Sidebar({ currentScreen, onScreenChange, currentUser, unreadCount, onLogout }: SidebarProps) {
  const navItems = [
    { id: 'feed', label: 'Trang chủ', icon: Home },
    { id: 'discover', label: 'Khám phá', icon: Compass },
    { id: 'library', label: 'Thư viện của tôi', icon: BookOpen },
    { id: 'saved', label: 'Tuyển tập đã lưu', icon: Bookmark },
  ];

  return (
    <aside className="w-64 h-[calc(100vh-4.5rem)] sticky top-18 hidden md:flex flex-col justify-between border-r border-stone-200/60 bg-stone-50/20 p-5 font-sans">
      <div className="flex flex-col gap-6">
        {/* Navigation list */}
        <nav className="flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onScreenChange(item.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${
                  isActive
                    ? 'bg-amber-100/60 text-amber-900 shadow-sm shadow-amber-900/5'
                    : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                }`}
              >
                <Icon
                  className={`w-5 h-5 transition-transform duration-200 group-hover:scale-105 ${
                    isActive ? 'text-amber-800' : 'text-stone-400 group-hover:text-stone-600'
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}

          {/* Admin panel accessibility */}
          <button
            onClick={() => onScreenChange('admin')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${
              currentScreen === 'admin'
                ? 'bg-stone-900 text-white shadow-md'
                : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
            }`}
          >
            <Shield
              className={`w-5 h-5 ${
                currentScreen === 'admin' ? 'text-amber-400' : 'text-stone-400 group-hover:text-stone-600'
              }`}
            />
            <span>Quản trị viên</span>
          </button>
        </nav>

        {/* Main Compose Button */}
        <button
          onClick={() => onScreenChange('write')}
          className="flex items-center justify-center gap-2 w-full py-3.5 px-4 bg-gradient-to-r from-amber-700 to-amber-800 hover:from-amber-800 hover:to-amber-950 text-white rounded-xl text-sm font-semibold transition-all duration-300 shadow-lg shadow-amber-900/10 hover:shadow-xl hover:shadow-amber-950/20 group hover:-translate-y-0.5"
        >
          <PenTool className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-12" />
          <span>Sáng tác bài mới</span>
        </button>
      </div>

      {/* User Quick Info at bottom */}
      <div className="border-t border-stone-200/60 pt-4 flex items-center justify-between">
        <button
          onClick={() => onScreenChange('profile')}
          className="flex items-center gap-3 hover:opacity-85 text-left group transition-opacity"
        >
          <div className="relative">
            <img
              src={currentUser.avatar}
              alt={currentUser.displayName}
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full border border-amber-900/10 object-cover"
            />
            {currentUser.isVerified && (
              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-amber-500 rounded-full border border-white flex items-center justify-center text-[8px] text-white font-bold">
                ✓
              </span>
            )}
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-stone-800 group-hover:text-amber-900">
              {currentUser.displayName}
            </span>
            <span className="text-[10px] text-stone-500 font-mono">@{currentUser.username}</span>
          </div>
        </button>

        <button
          onClick={() => {
            if (onLogout) {
              onLogout();
            } else {
              alert('Đăng xuất thành công!');
            }
          }}
          title="Đăng xuất"
          className="p-2 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
}
