import React, { useState, useEffect } from 'react';
import { Home, Compass, Bookmark, Bell, Shield, PenTool, Award, Users, BookOpen, Menu, X, ArrowLeft, User as UserIcon } from 'lucide-react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import HomeFeed from './components/HomeFeed';
import PoemReader from './components/PoemReader';
import ProfileView from './components/ProfileView';
import WriterMode from './components/WriterMode';
import AdminHub from './components/AdminHub';
import LoginScreen from './components/LoginScreen';
import ForgotPassword from './components/ForgotPassword';
import EditProfile from './components/EditProfile';
import EditPoem from './components/EditPoem';

import type { Poem, User, Comment, Notification, PendingPoem, ReportedUser, AdminStats } from './poetryTypes';
import {
  CURRENT_USER,
  INITIAL_USERS,
  INITIAL_POEMS,
  INITIAL_COMMENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PENDING_POEMS,
  INITIAL_REPORTED_USERS
} from './data';

export default function App() {
  // State management (with localStorage persistent hydration)
  const [poems, setPoems] = useState<Poem[]>(() => {
    const saved = localStorage.getItem('thinhac_poems');
    return saved ? JSON.parse(saved) : INITIAL_POEMS;
  });

  const [comments, setComments] = useState<Record<string, Comment[]>>(() => {
    const saved = localStorage.getItem('thinhac_comments');
    return saved ? JSON.parse(saved) : INITIAL_COMMENTS;
  });

  const [currentUser, setCurrentUser] = useState<User>(() => {
    const saved = localStorage.getItem('thinhac_current_user');
    return saved ? JSON.parse(saved) : CURRENT_USER;
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('thinhac_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [pendingPoems, setPendingPoems] = useState<PendingPoem[]>(() => {
    const saved = localStorage.getItem('thinhac_pending_poems');
    return saved ? JSON.parse(saved) : INITIAL_PENDING_POEMS;
  });

  const [reportedUsers, setReportedUsers] = useState<ReportedUser[]>(() => {
    const saved = localStorage.getItem('thinhac_reported_users');
    return saved ? JSON.parse(saved) : INITIAL_REPORTED_USERS;
  });

  const [currentScreen, setCurrentScreen] = useState<string>('feed');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    const saved = localStorage.getItem('thinhac_is_logged_in');
    return saved ? JSON.parse(saved) : true;
  });

  const [adminStats, setAdminStats] = useState<AdminStats>({
    newUsers: 1284,
    newPoems: 456,
    interactions: 42890,
    avgReadingTime: '08:42'
  });

  // Sync state with localStorage on changes
  useEffect(() => {
    localStorage.setItem('thinhac_is_logged_in', JSON.stringify(isLoggedIn));
  }, [isLoggedIn]);

  useEffect(() => {
    localStorage.setItem('thinhac_poems', JSON.stringify(poems));
  }, [poems]);

  useEffect(() => {
    localStorage.setItem('thinhac_comments', JSON.stringify(comments));
  }, [comments]);

  useEffect(() => {
    localStorage.setItem('thinhac_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('thinhac_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('thinhac_pending_poems', JSON.stringify(pendingPoems));
  }, [pendingPoems]);

  useEffect(() => {
    localStorage.setItem('thinhac_reported_users', JSON.stringify(reportedUsers));
  }, [reportedUsers]);

  // Core handlers
  const handleLikePoem = (poemId: string) => {
    setPoems(prevPoems =>
      prevPoems.map(p => {
        if (p.id === poemId) {
          const isLikedNow = !p.isLiked;
          return {
            ...p,
            isLiked: isLikedNow,
            likesCount: isLikedNow ? p.likesCount + 1 : p.likesCount - 1
          };
        }
        return p;
      })
    );
  };

  const handleBookmarkPoem = (poemId: string) => {
    setPoems(prevPoems =>
      prevPoems.map(p => {
        if (p.id === poemId) {
          const isBookmarkedNow = !p.isBookmarked;
          return {
            ...p,
            isBookmarked: isBookmarkedNow,
            bookmarksCount: isBookmarkedNow ? p.bookmarksCount + 1 : p.bookmarksCount - 1
          };
        }
        return p;
      })
    );
  };

  const handleAddComment = (poemId: string, contentText: string) => {
    const newComment: Comment = {
      id: `cmt_${Date.now()}`,
      poemId,
      userId: currentUser.id,
      userName: currentUser.displayName,
      userAvatar: currentUser.avatar,
      content: contentText,
      createdAt: new Date().toISOString(),
      likes: 0,
      isLiked: false,
      replies: []
    };

    setComments(prev => ({
      ...prev,
      [poemId]: [newComment, ...(prev[poemId] || [])]
    }));

    setPoems(prevPoems =>
      prevPoems.map(p => (p.id === poemId ? { ...p, commentsCount: p.commentsCount + 1 } : p))
    );
  };

  const handleAddReply = (poemId: string, commentId: string, replyText: string) => {
    const newReply = {
      id: `rep_${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.displayName,
      userAvatar: currentUser.avatar,
      content: replyText,
      createdAt: new Date().toISOString(),
      likes: 0,
      isLiked: false
    };

    setComments(prev => {
      const poemCmts = prev[poemId] || [];
      const updatedCmts = poemCmts.map(c => {
        if (c.id === commentId) {
          return {
            ...c,
            replies: [...(c.replies || []), newReply]
          };
        }
        return c;
      });
      return { ...prev, [poemId]: updatedCmts };
    });
  };

  const handleLikeComment = (poemId: string, commentId: string) => {
    setComments(prev => {
      const poemCmts = prev[poemId] || [];
      const updated = poemCmts.map(c => {
        if (c.id === commentId) {
          const likedNow = !c.isLiked;
          return {
            ...c,
            isLiked: likedNow,
            likes: likedNow ? c.likes + 1 : c.likes - 1
          };
        }
        return c;
      });
      return { ...prev, [poemId]: updated };
    });
  };

  const handleLikeReply = (poemId: string, commentId: string, replyId: string) => {
    setComments(prev => {
      const poemCmts = prev[poemId] || [];
      const updated = poemCmts.map(c => {
        if (c.id === commentId) {
          const updatedReplies = (c.replies || []).map(r => {
            if (r.id === replyId) {
              const likedNow = !r.isLiked;
              return {
                ...r,
                isLiked: likedNow,
                likes: likedNow ? r.likes + 1 : r.likes - 1
              };
            }
            return r;
          });
          return { ...c, replies: updatedReplies };
        }
        return c;
      });
      return { ...prev, [poemId]: updated };
    });
  };

  const handlePublishPoem = (poemData: Partial<Poem>) => {
    const newPoem: Poem = {
      id: `poem_${Date.now()}`,
      title: poemData.title || 'Chưa đặt tên',
      authorId: currentUser.id,
      authorName: currentUser.displayName,
      authorAvatar: currentUser.avatar,
      content: poemData.content || '',
      genre: poemData.genre || 'Tự do',
      createdAt: new Date().toISOString(),
      tags: poemData.tags || [],
      likesCount: 0,
      commentsCount: 0,
      sharesCount: 0,
      bookmarksCount: 0,
      isLiked: false,
      isBookmarked: false
    };

    setPoems([newPoem, ...poems]);
    setCurrentUser(prev => ({
      ...prev,
      poemsCount: prev.poemsCount + 1
    }));
    
    // Update admin stats
    setAdminStats(prev => ({
      ...prev,
      newPoems: prev.newPoems + 1
    }));

    alert(`Tác phẩm "${newPoem.title}" đã được đăng tải thành công lên trang chủ Thi Nhạc!`);
    setCurrentScreen('feed');
  };

  // Administration queue handlers
  const handleApprovePoem = (poemId: string) => {
    const target = pendingPoems.find(p => p.id === poemId);
    if (!target) return;

    const newPoem: Poem = {
      id: `poem_${Date.now()}`,
      title: target.title,
      authorId: 'author_external',
      authorName: target.authorName,
      authorAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=faces',
      content: target.content,
      genre: target.genre,
      createdAt: new Date().toISOString(),
      tags: ['CổĐiển', 'BìnhDuyệt'],
      likesCount: 0,
      commentsCount: 0,
      sharesCount: 0,
      bookmarksCount: 0,
      isLiked: false,
      isBookmarked: false
    };

    setPoems([newPoem, ...poems]);
    setPendingPoems(prev => prev.filter(p => p.id !== poemId));
    
    // Update admin stats
    setAdminStats(prev => ({
      ...prev,
      newPoems: prev.newPoems + 1
    }));

    alert(`Bài viết "${target.title}" đã được duyệt thành công và đưa lên trang chủ!`);
  };

  const handleRejectPoem = (poemId: string) => {
    const target = pendingPoems.find(p => p.id === poemId);
    if (!target) return;
    setPendingPoems(prev => prev.filter(p => p.id !== poemId));
    alert(`Đã từ chối tác phẩm "${target.title}". Tác giả sẽ nhận được phản hồi.`);
  };

  const handleWarnUser = (userId: string) => {
    const target = reportedUsers.find(u => u.id === userId);
    if (!target) return;
    alert(`Đã gửi cảnh cáo chính thức đến tài khoản ${target.displayName} (@${target.username}) về vi phạm văn phong cộng đồng.`);
  };

  const handleBlockUser = (userId: string) => {
    const target = reportedUsers.find(u => u.id === userId);
    if (!target) return;
    setReportedUsers(prev => prev.filter(u => u.id !== userId));
    alert(`Đã khóa vĩnh viễn tài khoản ${target.displayName} và đình chỉ mọi quyền sáng tác trên Thi Nhạc.`);
  };

  const handleUpdateProfile = (displayName: string, bio: string) => {
    setCurrentUser(prev => ({
      ...prev,
      displayName,
      bio
    }));
    // Sync displays names in current user's poems
    setPoems(prevPoems =>
      prevPoems.map(p => (p.authorId === currentUser.id ? { ...p, authorName: displayName } : p))
    );
    alert('Đã lưu thay đổi hồ sơ cá nhân!');
  };

  const handleFullProfileSave = (displayName: string, bio: string, avatar: string, coverImage: string) => {
    setCurrentUser(prev => ({
      ...prev,
      displayName,
      bio,
      avatar,
      coverImage
    }));
    // Sync display names and avatars in user's poems
    setPoems(prevPoems =>
      prevPoems.map(p => (p.authorId === currentUser.id ? { ...p, authorName: displayName, authorAvatar: avatar } : p))
    );
    alert('Đã lưu thay đổi hồ sơ cá nhân thành công!');
    setCurrentScreen('profile');
  };

  const handleSavePoemEdit = (poemId: string, updatedData: Partial<Poem>) => {
    setPoems(prevPoems =>
      prevPoems.map(p => {
        if (p.id === poemId) {
          return {
            ...p,
            ...updatedData
          };
        }
        return p;
      })
    );
    alert('Đã lưu thay đổi tác phẩm thành công!');
    setCurrentScreen(`read:${poemId}`);
  };

  const handleDeletePoem = (poemId: string) => {
    setPoems(prevPoems => prevPoems.filter(p => p.id !== poemId));
    setCurrentUser(prev => ({
      ...prev,
      poemsCount: Math.max(0, prev.poemsCount - 1)
    }));
    alert('Đã xóa tác phẩm khỏi hệ thống!');
    setCurrentScreen('feed');
  };

  const handleMarkNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  // Screen parser routing
  const renderActiveScreen = () => {
    if (currentScreen.startsWith('read:')) {
      const pId = currentScreen.split(':')[1];
      const activePoem = poems.find(p => p.id === pId);
      if (activePoem) {
        return (
          <PoemReader
            poem={activePoem}
            comments={comments[activePoem.id] || []}
            currentUser={currentUser}
            onBack={() => setCurrentScreen('feed')}
            onLikePoem={handleLikePoem}
            onBookmarkPoem={handleBookmarkPoem}
            onAddComment={handleAddComment}
            onAddReply={handleAddReply}
            onLikeComment={handleLikeComment}
            onLikeReply={handleLikeReply}
            onEditPoem={(id) => setCurrentScreen(`edit-poem:${id}`)}
          />
        );
      }
    }

    if (currentScreen.startsWith('edit-poem:')) {
      const pId = currentScreen.split(':')[1];
      const activePoem = poems.find(p => p.id === pId);
      if (activePoem) {
        return (
          <EditPoem
            poem={activePoem}
            onSave={handleSavePoemEdit}
            onDelete={handleDeletePoem}
            onCancel={() => setCurrentScreen(`read:${pId}`)}
          />
        );
      }
    }

    if (currentScreen.startsWith('profile:')) {
      const poetId = currentScreen.split(':')[1];
      const poetUser = INITIAL_USERS.find(u => u.id === poetId) || currentUser;
      return (
        <ProfileView
          poet={poetUser}
          isCurrentUser={poetUser.id === currentUser.id}
          poems={poems}
          onPoemSelect={(id) => setCurrentScreen(`read:${id}`)}
          onUpdateProfile={handleUpdateProfile}
          onEditProfile={() => setCurrentScreen('edit-profile')}
        />
      );
    }

    switch (currentScreen) {
      case 'profile':
        return (
          <ProfileView
            poet={currentUser}
            isCurrentUser={true}
            poems={poems}
            onPoemSelect={(id) => setCurrentScreen(`read:${id}`)}
            onUpdateProfile={handleUpdateProfile}
            onEditProfile={() => setCurrentScreen('edit-profile')}
          />
        );
      case 'edit-profile':
        return (
          <EditProfile
            currentUser={currentUser}
            onSave={handleFullProfileSave}
            onCancel={() => setCurrentScreen('profile')}
          />
        );
      case 'write':
        return (
          <WriterMode
            currentUser={currentUser}
            onPublish={handlePublishPoem}
            onCancel={() => setCurrentScreen('feed')}
          />
        );
      case 'admin':
        return (
          <AdminHub
            stats={adminStats}
            pendingPoems={pendingPoems}
            reportedUsers={reportedUsers}
            onApprovePoem={handleApprovePoem}
            onRejectPoem={handleRejectPoem}
            onWarnUser={handleWarnUser}
            onBlockUser={handleBlockUser}
          />
        );
      case 'saved':
        return (
          <div className="flex-1 p-8 bg-stone-50/30 overflow-y-auto">
            <h2 className="text-xl font-serif font-bold text-stone-900 border-b border-stone-200 pb-3 mb-6">Tác phẩm bạn đã lưu giữ</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {poems.filter(p => p.isBookmarked).length === 0 ? (
                <div className="col-span-2 py-16 text-center bg-white rounded-2xl border border-stone-100">
                  <p className="text-stone-400 font-serif italic text-sm">Chưa lưu tác phẩm nào.</p>
                </div>
              ) : (
                poems.filter(p => p.isBookmarked).map(poem => (
                  <div
                    key={poem.id}
                    onClick={() => setCurrentScreen(`read:${poem.id}`)}
                    className="bg-white hover:bg-stone-50 rounded-2xl p-5 border border-stone-200/50 hover:border-amber-900/15 cursor-pointer shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between h-44 group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="px-2 py-0.5 bg-stone-50 border border-stone-200/30 text-stone-500 text-[9px] font-bold rounded">
                          {poem.genre}
                        </span>
                        <span className="text-xs text-stone-600 font-semibold">{poem.authorName}</span>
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
          </div>
        );
      case 'notifications':
        return (
          <div className="flex-1 p-4 md:p-8 bg-stone-50/30 overflow-y-auto">
            <h2 className="text-xl font-serif font-bold text-stone-900 border-b border-stone-200 pb-3 mb-6">Trung tâm thông báo</h2>
            <div className="flex flex-col gap-3 max-w-2xl bg-white rounded-2xl border border-stone-200/60 shadow-sm p-4">
              {notifications.map(n => (
                <div
                  key={n.id}
                  onClick={() => {
                    if (n.targetId) setCurrentScreen(`read:${n.targetId}`);
                  }}
                  className="flex items-center gap-3 p-3.5 hover:bg-stone-50 rounded-xl cursor-pointer transition-colors border-b border-stone-100 last:border-none"
                >
                  <img
                    src={n.userAvatar}
                    alt={n.userName}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1 text-xs">
                    <p className="text-stone-800">
                      <span className="font-semibold text-stone-950">{n.userName}</span> {n.actionText}
                      {n.targetTitle && <span className="font-medium text-amber-800 italic"> "{n.targetTitle}"</span>}
                    </p>
                    <span className="text-[10px] text-stone-400 mt-1 block">
                      {new Date(n.createdAt).toLocaleString('vi-VN')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return (
          <HomeFeed
            poems={poems}
            onPoemSelect={(id) => setCurrentScreen(`read:${id}`)}
            onPoetSelect={(id) => setCurrentScreen(`profile:${id}`)}
            onLikePoem={handleLikePoem}
            onBookmarkPoem={handleBookmarkPoem}
            onScreenChange={(scr) => setCurrentScreen(scr)}
          />
        );
    }
  };

  const handleSidebarScreenChange = (screenId: string) => {
    setCurrentScreen(screenId);
    setIsMobileMenuOpen(false);
  };

  if (!isLoggedIn) {
    if (currentScreen === 'forgot-password') {
      return (
        <ForgotPassword
          onBackToLogin={() => setCurrentScreen('login')}
        />
      );
    }
    return (
      <LoginScreen
        onLogin={() => {
          setIsLoggedIn(true);
          setCurrentScreen('feed');
        }}
        onForgotPassword={() => setCurrentScreen('forgot-password')}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 text-stone-900 selection:bg-amber-100 selection:text-amber-900 font-sans">
      
      <Header
        currentUser={currentUser}
        notifications={notifications}
        onScreenChange={handleSidebarScreenChange}
        currentScreen={currentScreen}
        onMarkNotificationsRead={handleMarkNotificationsRead}
        onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        isMobileMenuOpen={isMobileMenuOpen}
      />

      <div className="flex-1 flex relative">
        
        {/* Persistent left sidebar on desktop */}
        <Sidebar
          currentScreen={currentScreen}
          onScreenChange={handleSidebarScreenChange}
          currentUser={currentUser}
          unreadCount={notifications.filter(n => !n.isRead).length}
          onLogout={() => {
            setIsLoggedIn(false);
            setCurrentScreen('login');
          }}
        />

        {/* Mobile menu slide-out drawer */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-30 flex md:hidden animate-in fade-in duration-300">
            {/* Backdrop filter overlay */}
            <div
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute inset-0 bg-stone-950/40 backdrop-blur-sm"
            />
            
            {/* Mobile Sidebar panel */}
            <div className="w-64 h-full bg-white relative p-5 flex flex-col justify-between border-r border-stone-200 animate-in slide-in-from-left duration-300">
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-stone-400">Danh mục</span>
                  <button onClick={() => setIsMobileMenuOpen(false)}>
                    <X className="w-5 h-5 text-stone-500 hover:text-stone-800" />
                  </button>
                </div>

                <nav className="flex flex-col gap-1.5">
                  {[
                    { id: 'feed', label: 'Trang chủ', icon: Home },
                    { id: 'saved', label: 'Tuyển tập đã lưu', icon: Bookmark },
                    { id: 'notifications', label: 'Trung tâm báo động', icon: Bell },
                    { id: 'admin', label: 'Bảng quản trị', icon: Shield },
                  ].map((item) => {
                    const Icon = item.icon;
                    const isActive = currentScreen === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleSidebarScreenChange(item.id)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold text-left transition-all ${
                          isActive
                            ? 'bg-amber-50 text-amber-800'
                            : 'text-stone-600 hover:bg-stone-50 hover:text-stone-900'
                        }`}
                      >
                        <Icon className="w-4.5 h-4.5" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </nav>

                <button
                  onClick={() => handleSidebarScreenChange('write')}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-gradient-to-r from-amber-700 to-amber-800 text-white rounded-xl text-xs font-bold shadow"
                >
                  <PenTool className="w-4 h-4" />
                  <span>Sáng tác bài mới</span>
                </button>
              </div>

              {/* User bottom profile trigger */}
              <div className="border-t border-stone-100 pt-4 flex items-center gap-3">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.displayName}
                  className="w-9 h-9 rounded-full object-cover"
                />
                <button
                  onClick={() => handleSidebarScreenChange('profile')}
                  className="flex flex-col text-left"
                >
                  <span className="text-xs font-bold text-stone-800">{currentUser.displayName}</span>
                  <span className="text-[10px] text-stone-400 font-mono">@{currentUser.username}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Central main render screen viewport */}
        {renderActiveScreen()}

      </div>

      {/* Mobile Sticky bottom navigation panel (Standard responsive usability) */}
      <div className="md:hidden h-14 bg-white border-t border-stone-200/80 sticky bottom-0 z-40 px-4 flex items-center justify-around text-stone-400">
        {[
          { id: 'feed', label: 'Trang chủ', icon: Home },
          { id: 'write', label: 'Sáng tác', icon: PenTool },
          { id: 'admin', label: 'Quản trị', icon: Shield },
          { id: 'profile', label: 'Hồ sơ', icon: UserIcon }
        ].map((item) => {
          const Icon = item.icon;
          const isActive = currentScreen === item.id || (item.id === 'profile' && currentScreen.startsWith('profile'));
          return (
            <button
              key={item.id}
              onClick={() => setCurrentScreen(item.id)}
              className={`flex flex-col items-center gap-1 transition-colors relative py-1 px-3 ${
                isActive ? 'text-amber-800 font-semibold' : 'hover:text-stone-700'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[9px]">{item.label}</span>
            </button>
          );
        })}
      </div>

    </div>
  );
}
