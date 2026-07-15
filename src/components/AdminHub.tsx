import React, { useState } from 'react';
import { Shield, Users, BookOpen, MessageSquare, Clock, Check, X, AlertTriangle, ArrowRight, BarChart3, Trash2 } from 'lucide-react';
import type { PendingPoem, ReportedUser, AdminStats } from '../poetryTypes';

interface AdminHubProps {
  stats: AdminStats;
  pendingPoems: PendingPoem[];
  reportedUsers: ReportedUser[];
  onApprovePoem: (poemId: string) => void;
  onRejectPoem: (poemId: string) => void;
  onWarnUser: (userId: string) => void;
  onBlockUser: (userId: string) => void;
}

export default function AdminHub({
  stats,
  pendingPoems,
  reportedUsers,
  onApprovePoem,
  onRejectPoem,
  onWarnUser,
  onBlockUser
}: AdminHubProps) {
  const [activeQueueTab, setActiveQueueTab] = useState<'pending' | 'reported'>('pending');
  const [expandedPoemId, setExpandedPoemId] = useState<string | null>(null);

  // SVG Chart points calculations
  const chartPoints = "10,70 30,55 50,40 70,60 90,30 110,45 130,15 150,25 170,10";

  return (
    <div className="flex-1 bg-stone-950 text-stone-100 p-4 md:p-8 overflow-y-auto h-[calc(100vh-4.5rem)] font-sans">
      
      {/* Header banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-800 pb-5 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-wide">Thi Nhạc Admin Hub</h1>
            <p className="text-xs text-stone-500 font-medium">Bảng quản trị hệ thống và kiểm duyệt văn phong</p>
          </div>
        </div>

        <div className="text-[11px] font-mono bg-stone-900 border border-stone-800 rounded-xl px-4 py-2 text-stone-400">
          Hệ thống trực tuyến • Phiên bản 1.0.4
        </div>
      </div>

      {/* Key Stats Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Thành viên mới', value: stats.newUsers.toLocaleString(), change: '+12%', sub: 'trong tuần này', icon: Users, color: 'text-blue-500 bg-blue-500/5 border-blue-500/10' },
          { label: 'Tác phẩm mới', value: stats.newPoems.toLocaleString(), change: '+8%', sub: 'đã đăng tải', icon: BookOpen, color: 'text-amber-500 bg-amber-500/5 border-amber-500/10' },
          { label: 'Tổng tương tác', value: stats.interactions.toLocaleString(), change: '+24%', sub: 'thích & bình luận', icon: MessageSquare, color: 'text-rose-500 bg-rose-500/5 border-rose-500/10' },
          { label: 'Thời gian đọc avg', value: stats.avgReadingTime, change: '08:42 m', sub: 'trên mỗi phiên', icon: Clock, color: 'text-emerald-500 bg-emerald-500/5 border-emerald-500/10' }
        ].map((card, idx) => {
          const Icon = card.icon;
          return (
            <div key={idx} className={`bg-stone-900 border ${card.color} rounded-2xl p-5 shadow flex flex-col gap-3`}>
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold tracking-wider text-stone-500">{card.label}</span>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold font-mono text-stone-100">{card.value}</span>
                <span className="text-xs font-bold text-emerald-500">{card.change}</span>
              </div>
              <span className="text-[10px] text-stone-500 font-light">{card.sub}</span>
            </div>
          );
        })}
      </div>

      {/* Charts section (custom raw SVGs for 100% responsiveness & clean aesthetic) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        
        {/* Weekly activity chart */}
        <div className="lg:col-span-8 bg-stone-900 border border-stone-800/80 rounded-2xl p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-stone-800 pb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-400">Tần suất sáng tác (Hàng tuần)</span>
            <span className="text-[10px] text-stone-500 font-mono">Đơn vị: Bài thơ</span>
          </div>

          <div className="h-44 w-full relative pt-2">
            <svg viewBox="0 0 180 80" className="w-full h-full overflow-visible">
              {/* Grids */}
              <line x1="10" y1="10" x2="170" y2="10" stroke="#2c2c2c" strokeWidth="0.5" strokeDasharray="2,2" />
              <line x1="10" y1="40" x2="170" y2="40" stroke="#2c2c2c" strokeWidth="0.5" strokeDasharray="2,2" />
              <line x1="10" y1="70" x2="170" y2="70" stroke="#2c2c2c" strokeWidth="0.5" />
              
              {/* Area under line */}
              <polygon points="10,70 10,70 30,55 50,40 70,60 90,30 110,45 130,15 150,25 170,10 170,70" fill="url(#chartGrad)" opacity="0.1" />
              
              {/* Line graph */}
              <polyline points={chartPoints} fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              
              {/* Tooltip circles */}
              <circle cx="130" cy="15" r="3.5" fill="#f59e0b" stroke="#1c1917" strokeWidth="1" />
              
              {/* Gradients */}
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
            
            {/* Week days labels */}
            <div className="flex justify-between px-3 text-[9px] text-stone-500 font-mono mt-1">
              <span>Th2</span><span>Th3</span><span>Th4</span><span>Th5</span><span>Th6</span><span>Th7</span><span>CN</span>
            </div>
          </div>
        </div>

        {/* Poetry Genre Donut Chart */}
        <div className="lg:col-span-4 bg-stone-900 border border-stone-800/80 rounded-2xl p-5 flex flex-col gap-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-stone-400 border-b border-stone-800 pb-2">Thể loại thịnh hành</span>
          
          <div className="flex items-center justify-center gap-6 h-44">
            <svg width="100" height="100" viewBox="0 0 36 36" className="transform -rotate-90">
              {/* Background circle */}
              <circle cx="18" cy="18" r="15.915" fill="none" stroke="#222" strokeWidth="3.5" />
              {/* Tự do (40%) */}
              <circle cx="18" cy="18" r="15.915" fill="none" stroke="#f59e0b" strokeWidth="3.5" strokeDasharray="40 60" strokeDashoffset="0" />
              {/* Lục bát (35%) */}
              <circle cx="18" cy="18" r="15.915" fill="none" stroke="#3b82f6" strokeWidth="3.5" strokeDasharray="35 65" strokeDashoffset="-40" />
              {/* Thất ngôn (15%) */}
              <circle cx="18" cy="18" r="15.915" fill="none" stroke="#ec4899" strokeWidth="3.5" strokeDasharray="15 85" strokeDashoffset="-75" />
              {/* Khác (10%) */}
              <circle cx="18" cy="18" r="15.915" fill="none" stroke="#10b981" strokeWidth="3.5" strokeDasharray="10 90" strokeDashoffset="-90" />
            </svg>

            <div className="flex flex-col gap-1.5 text-[10.5px]">
              <div className="flex items-center gap-1.5 text-stone-300">
                <span className="w-2.5 y-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
                <span>Tự do (40%)</span>
              </div>
              <div className="flex items-center gap-1.5 text-stone-300">
                <span className="w-2.5 y-2.5 h-2.5 rounded-full bg-blue-500 inline-block" />
                <span>Lục bát (35%)</span>
              </div>
              <div className="flex items-center gap-1.5 text-stone-300">
                <span className="w-2.5 y-2.5 h-2.5 rounded-full bg-pink-500 inline-block" />
                <span>Thất ngôn (15%)</span>
              </div>
              <div className="flex items-center gap-1.5 text-stone-300">
                <span className="w-2.5 y-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
                <span>Khác (10%)</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Moderation section (interactive tabs to review queues) */}
      <div className="bg-stone-900 border border-stone-800/80 rounded-2xl overflow-hidden shadow-md">
        
        {/* Moderation tabs */}
        <div className="flex bg-stone-950 border-b border-stone-800 px-4">
          {[
            { id: 'pending', label: 'Bài thơ phê duyệt', count: pendingPoems.length },
            { id: 'reported', label: 'Báo cáo vi phạm', count: reportedUsers.length }
          ].map(q => (
            <button
              key={q.id}
              onClick={() => setActiveQueueTab(q.id as any)}
              className={`px-5 py-4 border-b-2 text-xs font-semibold tracking-wide flex items-center gap-2 transition-colors cursor-pointer ${
                activeQueueTab === q.id
                  ? 'border-amber-500 text-amber-500 bg-amber-500/5'
                  : 'border-transparent text-stone-500 hover:text-stone-300'
              }`}
            >
              <span>{q.label}</span>
              {q.count > 0 && (
                <span className="bg-amber-500 text-stone-950 text-[10px] font-bold px-1.5 py-0.2 rounded-full font-mono">
                  {q.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Queues Body list */}
        <div className="p-5">
          {activeQueueTab === 'pending' ? (
            pendingPoems.length === 0 ? (
              <div className="py-12 text-center text-xs text-stone-500 italic font-serif">
                Tuyệt vời! Không còn bài viết nào đang đợi phê duyệt.
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {pendingPoems.map(poem => {
                  const isExpanded = expandedPoemId === poem.id;
                  return (
                    <div key={poem.id} className="border border-stone-800 bg-stone-950/40 rounded-xl p-4 flex flex-col gap-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex flex-col">
                          <span className="text-xs font-bold text-stone-200">
                            {poem.title} — <span className="font-semibold text-amber-500">@{poem.authorName}</span>
                          </span>
                          <span className="text-[10px] text-stone-500 font-mono">
                            Nộp lúc: {new Date(poem.submittedAt).toLocaleString('vi-VN')} • Thể loại: {poem.genre}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setExpandedPoemId(isExpanded ? null : poem.id)}
                            className="px-3 py-1.5 bg-stone-800 hover:bg-stone-750 rounded-lg text-[10.5px] font-semibold text-stone-300"
                          >
                            {isExpanded ? 'Thu nhỏ' : 'Xem nội dung'}
                          </button>
                          
                          <button
                            onClick={() => onApprovePoem(poem.id)}
                            className="p-1.5 bg-emerald-500 hover:bg-emerald-400 text-stone-950 rounded-lg transition-colors"
                            title="Phê duyệt bài đăng"
                          >
                            <Check className="w-4 h-4 font-bold" />
                          </button>

                          <button
                            onClick={() => onRejectPoem(poem.id)}
                            className="p-1.5 bg-red-500/20 hover:bg-red-500 text-red-500 hover:text-stone-950 border border-red-500/30 rounded-lg transition-all"
                            title="Từ chối phê duyệt"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="mt-2 p-4 bg-stone-900 border border-stone-800 rounded-lg">
                          <p className="text-xs font-serif italic text-stone-300 whitespace-pre-line leading-loose tracking-wide">
                            {poem.content}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )
          ) : (
            reportedUsers.length === 0 ? (
              <div className="py-12 text-center text-xs text-stone-500 italic font-serif">
                An toàn! Chưa có người dùng nào bị báo cáo.
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {reportedUsers.map(user => (
                  <div key={user.id} className="border border-stone-800 bg-stone-950/40 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <img
                        src={user.avatar}
                        alt={user.displayName}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-stone-200">
                          {user.displayName} <span className="text-stone-500 font-mono font-medium">@{user.username}</span>
                        </span>
                        <p className="text-[10.5px] text-red-400 font-semibold flex items-center gap-1 mt-0.5">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          Lý do: {user.reason}
                        </p>
                        <span className="text-[10px] text-stone-500 font-medium font-mono">Báo cáo tích lũy: {user.reportsCount} lượt</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-auto">
                      <button
                        onClick={() => onWarnUser(user.id)}
                        className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-400 text-stone-950 rounded-lg text-xs font-bold transition-all"
                      >
                        Cảnh cáo
                      </button>
                      <button
                        onClick={() => onBlockUser(user.id)}
                        className="px-3.5 py-1.5 bg-red-600 hover:bg-red-500 text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Khóa tài khoản
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )
          )}
        </div>

      </div>

    </div>
  );
}
