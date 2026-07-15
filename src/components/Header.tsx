import React, { useState } from 'react';
import { Feather, Search, Bell, Menu, X, Check, Shield, User, PenTool, Award, Bookmark } from 'lucide-react';
import type { User as UserType, Notification } from '../poetryTypes';
import { formatFriendlyDate } from '../utils';

interface HeaderProps {
  currentUser: UserType;
  notifications: Notification[];
  onScreenChange: (screen: string) => void;
  currentScreen: string;
  onMarkNotificationsRead: () => void;
  onToggleMobileMenu: () => void;
  isMobileMenuOpen: boolean;
}

export default function Header({
  currentUser,
  notifications,
  onScreenChange,
  currentScreen,
  onMarkNotificationsRead,
  onToggleMobileMenu,
  isMobileMenuOpen
}: HeaderProps) {
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const unreadCount = notifications.filter(n => !n.isRead).length;

  const handleNotificationClick = (n: Notification) => {
    setIsNotifOpen(false);
    if (n.targetId) {
      onScreenChange(`read:${n.targetId}`);
    } else {
      onScreenChange('profile');
    }
  };

  return (
    <header className="h-18 w-full border-b border-stone-200/80 bg-white/95 backdrop-blur-md sticky top-0 z-40 px-4 md:px-8 flex items-center justify-between font-sans">
      
      {/* Left logo section */}
      <div className="flex items-center gap-3">
        {/* Mobile menu trigger */}
        <button
          onClick={onToggleMobileMenu}
          className="p-1.5 text-stone-600 hover:bg-stone-100 rounded-lg md:hidden transition-colors"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        <button
          onClick={() => onScreenChange('feed')}
          className="flex items-center gap-2 group text-left"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-800 to-amber-950 flex items-center justify-center text-white shadow-md shadow-amber-950/10 group-hover:scale-105 transition-transform duration-300">
            <Feather className="w-5 h-5 -rotate-45" />
          </div>
          <div className="flex flex-col">
            <span className="text-base font-serif font-bold tracking-tight text-stone-900 group-hover:text-amber-800 transition-colors">
              THI NHẠC
            </span>
            <span className="text-[10px] tracking-wider text-stone-400 font-mono -mt-1 font-medium">PoetryHub</span>
          </div>
        </button>
      </div>

      {/* Center Search Bar */}
      <div className="hidden md:flex items-center flex-1 max-w-md mx-8 relative">
        <Search className="w-4 h-4 text-stone-400 absolute left-3.5 pointer-events-none" />
        <input
          type="text"
          placeholder="Tìm kiếm thi sĩ, tác phẩm, thể thơ..."
          className="w-full h-10 pl-10 pr-4 bg-stone-50 border border-stone-200/80 hover:border-stone-300 focus:border-amber-700/60 rounded-xl text-sm transition-all focus:outline-none focus:bg-white focus:ring-2 focus:ring-amber-700/5 text-stone-800"
        />
      </div>

      {/* Right control panel */}
      <div className="flex items-center gap-3.5">
        
        {/* Search on mobile trigger (mock modal or action) */}
        <button
          onClick={() => alert('Chức năng tìm kiếm đang được tải!')}
          className="p-2 text-stone-500 hover:text-stone-800 rounded-xl md:hidden transition-all hover:bg-stone-50"
        >
          <Search className="w-5 h-5" />
        </button>

        {/* Create button for tablet/mobile */}
        <button
          onClick={() => onScreenChange('write')}
          className="p-2 text-amber-800 hover:text-white bg-amber-50 hover:bg-amber-800 rounded-xl md:hidden transition-all"
          title="Sáng tác mới"
        >
          <PenTool className="w-5 h-5" />
        </button>

        {/* Notifications list trigger */}
        <div className="relative">
          <button
            onClick={() => {
              setIsNotifOpen(!isNotifOpen);
              if (!isNotifOpen && unreadCount > 0) {
                onMarkNotificationsRead();
              }
            }}
            className={`p-2.5 rounded-xl transition-all relative ${
              isNotifOpen ? 'bg-amber-50 text-amber-900' : 'text-stone-600 hover:bg-stone-50 hover:text-stone-900'
            }`}
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 text-white rounded-full flex items-center justify-center text-[9px] font-bold border border-white animate-pulse">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Dropdown notifications list */}
          {isNotifOpen && (
            <div className="absolute right-0 mt-3 w-80 md:w-96 bg-white rounded-2xl shadow-xl border border-stone-100 py-3 z-50 animate-in fade-in-50 duration-200">
              <div className="flex items-center justify-between px-4 pb-2 border-b border-stone-100">
                <span className="text-sm font-semibold text-stone-900">Thông báo gần đây</span>
                {unreadCount > 0 && (
                  <button
                    onClick={() => {
                      onMarkNotificationsRead();
                      setIsNotifOpen(false);
                    }}
                    className="flex items-center gap-1 text-[11px] font-semibold text-amber-700 hover:text-amber-900 transition-colors"
                  >
                    <Check className="w-3 h-3" />
                    Đánh dấu đã đọc
                  </button>
                )}
              </div>

              <div className="max-h-80 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="py-8 text-center text-xs text-stone-400 font-serif">
                    Chưa có thông báo nào dành cho bạn.
                  </div>
                ) : (
                  notifications.map((n) => (
                    <button
                      key={n.id}
                      onClick={() => handleNotificationClick(n)}
                      className={`w-full text-left px-4 py-3 hover:bg-stone-50 flex items-start gap-3 transition-colors border-b border-stone-50 last:border-b-0 ${
                        !n.isRead ? 'bg-amber-50/20' : ''
                      }`}
                    >
                      <img
                        src={n.userAvatar}
                        alt={n.userName}
                        referrerPolicy="no-referrer"
                        className="w-9 h-9 rounded-full object-cover border border-amber-950/5 mt-0.5"
                      />
                      <div className="flex-1">
                        <p className="text-xs text-stone-800">
                          <span className="font-semibold text-stone-950">{n.userName}</span>{' '}
                          {n.actionText}
                          {n.targetTitle && (
                            <span className="font-medium text-amber-800 italic"> "{n.targetTitle}"</span>
                          )}
                        </p>
                        <span className="text-[10px] text-stone-400 mt-1 block">
                          {formatFriendlyDate(n.createdAt)}
                        </span>
                      </div>
                      {!n.isRead && (
                        <span className="w-2 h-2 rounded-full bg-amber-600 self-center" />
                      )}
                    </button>
                  ))
                )}
              </div>

              <div className="border-t border-stone-100 pt-2 px-4 flex justify-center">
                <button
                  onClick={() => {
                    setIsNotifOpen(false);
                    onScreenChange('notifications');
                  }}
                  className="text-xs font-semibold text-stone-600 hover:text-amber-800 py-1"
                >
                  Xem tất cả thông báo
                </button>
              </div>
            </div>
          )}
        </div>

        {/* User avatar triggers profile view */}
        <button
          onClick={() => onScreenChange('profile')}
          className={`flex items-center gap-1.5 p-1 rounded-full border transition-all ${
            currentScreen === 'profile'
              ? 'border-amber-700 bg-amber-50/50'
              : 'border-stone-200/70 hover:bg-stone-50'
          }`}
        >
          <img
            src={currentUser.avatar}
            alt={currentUser.displayName}
            referrerPolicy="no-referrer"
            className="w-8 h-8 rounded-full object-cover"
          />
          <span className="text-xs font-semibold text-stone-700 pr-2 hidden lg:inline">
            {currentUser.displayName}
          </span>
        </button>
      </div>

    </header>
  );
}
