import React, { useState } from 'react';
import { ArrowLeft, Heart, MessageSquare, Share2, Bookmark, Moon, Sun, Type, Reply, Check, Trash2, Edit3 } from 'lucide-react';
import type { Poem, User, Comment } from '../poetryTypes';
import { formatFriendlyDate } from '../utils';

interface PoemReaderProps {
  poem: Poem;
  comments: Comment[];
  currentUser: User;
  onBack: () => void;
  onLikePoem: (id: string) => void;
  onBookmarkPoem: (id: string) => void;
  onAddComment: (poemId: string, content: string) => void;
  onAddReply: (poemId: string, commentId: string, content: string) => void;
  onLikeComment: (poemId: string, commentId: string) => void;
  onLikeReply: (poemId: string, commentId: string, replyId: string) => void;
  onEditPoem?: (id: string) => void;
}

export default function PoemReader({
  poem,
  comments,
  currentUser,
  onBack,
  onLikePoem,
  onBookmarkPoem,
  onAddComment,
  onAddReply,
  onLikeComment,
  onLikeReply,
  onEditPoem
}: PoemReaderProps) {
  const [readingTheme, setReadingTheme] = useState<'light' | 'sepia' | 'dark'>('light');
  const [fontSize, setFontSize] = useState<number>(18); // default font size in px
  const [newCommentText, setNewCommentText] = useState('');
  const [replyingCommentId, setReplyingCommentId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;
    onAddComment(poem.id, newCommentText.trim());
    setNewCommentText('');
  };

  const handleReplySubmit = (commentId: string, e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    onAddReply(poem.id, commentId, replyText.trim());
    setReplyText('');
    setReplyingCommentId(null);
  };

  const copyShareLink = () => {
    const mockUrl = `${window.location.origin}/poem/${poem.id}`;
    navigator.clipboard.writeText(mockUrl);
    alert('Đã sao chép liên kết tác phẩm thành công!');
  };

  const getThemeClass = () => {
    switch (readingTheme) {
      case 'dark': return 'poem-reading-dark';
      case 'sepia': return 'poem-reading-sepia';
      default: return 'poem-reading-light';
    }
  };

  return (
    <div className={`flex-1 overflow-y-auto font-sans transition-colors duration-300 ${getThemeClass()} p-4 md:p-8 flex flex-col items-center min-h-[calc(100vh-4.5rem)]`}>
      
      {/* Container wrapper limiting width for comfortable reading */}
      <div className="w-full max-w-2xl flex flex-col gap-8">
        
        {/* Reader Control Header */}
        <div className="flex items-center justify-between border-b border-stone-200/40 pb-4">
          <div className="flex items-center gap-2">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-xs font-semibold py-2 px-3.5 hover:bg-stone-500/10 rounded-xl transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Trở lại Trang chủ
            </button>
            {poem.authorId === currentUser.id && onEditPoem && (
              <button
                onClick={() => onEditPoem(poem.id)}
                className="flex items-center gap-1.5 text-xs font-bold py-2 px-3.5 bg-amber-50 text-amber-800 hover:bg-amber-100 rounded-xl transition-all cursor-pointer border border-amber-900/15"
              >
                <Edit3 className="w-3.5 h-3.5" />
                Sửa bài thơ
              </button>
            )}
          </div>

          {/* Reading preferences options */}
          <div className="flex items-center gap-2">
            {/* Font size adjustment */}
            <div className="flex items-center border border-stone-300/30 rounded-xl overflow-hidden bg-white/5 backdrop-blur">
              <button
                onClick={() => setFontSize(Math.max(14, fontSize - 2))}
                className="p-2 text-xs font-bold hover:bg-stone-500/10 transition-colors"
                title="Giảm cỡ chữ"
              >
                A-
              </button>
              <div className="px-1.5 text-xs font-mono font-semibold select-none flex items-center gap-1 opacity-75">
                <Type className="w-3.5 h-3.5" /> {fontSize}px
              </div>
              <button
                onClick={() => setFontSize(Math.min(26, fontSize + 2))}
                className="p-2 text-xs font-bold hover:bg-stone-500/10 transition-colors"
                title="Tăng cỡ chữ"
              >
                A+
              </button>
            </div>

            {/* Theme switcher dots */}
            <div className="flex items-center gap-1.5 p-1 bg-white/5 rounded-xl border border-stone-300/30">
              {[
                { id: 'light', label: 'Bản thảo', color: 'bg-stone-50 border border-stone-300' },
                { id: 'sepia', label: 'Cổ trang', color: 'bg-[#F4ECCF] border border-amber-800/10' },
                { id: 'dark', label: 'Bản thảo đêm (Nocturnal)', color: 'bg-[#12100E] border border-stone-800' }
              ].map(theme => (
                <button
                  key={theme.id}
                  onClick={() => setReadingTheme(theme.id as any)}
                  className={`w-6 h-6 rounded-full ${theme.color} flex items-center justify-center transition-transform hover:scale-110 relative`}
                  title={theme.label}
                >
                  {readingTheme === theme.id && (
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* The Poem Block (Centered Typography-heavy section) */}
        <article className="py-8 md:py-12 px-2 flex flex-col items-center text-center">
          <span className="px-3 py-1 bg-amber-500/10 text-amber-500 rounded-full text-[10px] font-bold font-mono uppercase tracking-widest mb-4 border border-amber-500/20">
            {poem.genre}
          </span>
          
          <h1 className="text-3xl md:text-4xl font-serif font-bold tracking-tight mb-3">
            {poem.title}
          </h1>

          <p className="text-xs font-medium tracking-wide opacity-75 font-sans mb-10">
            Sáng tác bởi <span className="font-semibold text-amber-500 underline decoration-dotted">@{poem.authorName}</span>
          </p>

          {/* Active Poem Body */}
          <div
            className="font-serif italic leading-loose tracking-wide whitespace-pre-line text-stone-800 dark:text-stone-100 mx-auto select-none max-w-lg transition-all duration-300"
            style={{ fontSize: `${fontSize}px` }}
          >
            {poem.content}
          </div>

          {/* Stamp/Seal at bottom */}
          <div className="mt-14 opacity-35 flex flex-col items-center gap-1">
            <div className="w-10 h-10 border-2 border-amber-600 rounded-full flex items-center justify-center text-[9px] font-serif font-bold text-amber-600 rotate-12">
              Thi Nhạc
            </div>
            <span className="text-[10px] font-mono tracking-wider">
              {new Date(poem.createdAt).toLocaleDateString('vi-VN', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
              })}
            </span>
          </div>
        </article>

        {/* Reader actions panel */}
        <div className="flex items-center justify-between border-t border-b border-stone-200/30 py-4 text-stone-500 dark:text-stone-400">
          <div className="flex items-center gap-6">
            <button
              onClick={() => onLikePoem(poem.id)}
              className={`flex items-center gap-2 text-sm font-medium transition-all duration-200 active:scale-105 ${
                poem.isLiked ? 'text-red-600' : 'hover:text-red-500'
              }`}
            >
              <Heart className={`w-5 h-5 ${poem.isLiked ? 'fill-red-600 text-red-600' : ''}`} />
              <span className="font-mono">{poem.likesCount} Thích</span>
            </button>

            <div className="flex items-center gap-2 text-sm">
              <MessageSquare className="w-5 h-5 text-stone-400" />
              <span className="font-mono">{poem.commentsCount} Bình luận</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={copyShareLink}
              className="p-2 hover:bg-stone-500/10 rounded-xl transition-all"
              title="Sao chép liên kết chia sẻ"
            >
              <Share2 className="w-5 h-5" />
            </button>

            <button
              onClick={() => onBookmarkPoem(poem.id)}
              className={`p-2 rounded-xl transition-all ${
                poem.isBookmarked ? 'text-amber-500 bg-amber-500/10' : 'hover:bg-stone-500/10'
              }`}
              title={poem.isBookmarked ? 'Bỏ lưu' : 'Lưu tác phẩm'}
            >
              <Bookmark className={`w-5 h-5 ${poem.isBookmarked ? 'fill-amber-500' : ''}`} />
            </button>
          </div>
        </div>

        {/* Comments Section (Bình luận thi văn) */}
        <div className="flex flex-col gap-6 pt-2 pb-16">
          <h3 className="text-base font-bold text-stone-900 dark:text-white flex items-center gap-2 border-b border-stone-200/30 pb-3">
            <span>Ý kiến độc giả</span>
            <span className="text-xs bg-stone-500/10 text-stone-500 py-0.5 px-2 rounded-full font-mono">
              {comments.length}
            </span>
          </h3>

          {/* New Comment Text Area */}
          <form onSubmit={handleCommentSubmit} className="flex gap-4">
            <img
              src={currentUser.avatar}
              alt={currentUser.displayName}
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full object-cover border border-amber-950/10"
            />
            <div className="flex-1 flex flex-col gap-2">
              <textarea
                value={newCommentText}
                onChange={(e) => setNewCommentText(e.target.value)}
                placeholder="Lời thơ lắng đọng, viết tiếp dăm ba lời gửi gắm..."
                rows={3}
                className="w-full p-4 rounded-xl text-sm bg-stone-100/40 dark:bg-stone-900/40 border border-stone-300/30 hover:border-stone-400 focus:border-amber-700/60 focus:outline-none transition-all resize-none focus:ring-2 focus:ring-amber-500/5 text-stone-800 dark:text-stone-100"
              />
              <button
                type="submit"
                disabled={!newCommentText.trim()}
                className="self-end px-5 py-2 bg-amber-700 hover:bg-amber-800 text-white rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 shadow shadow-amber-900/10 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Gửi bình luận
              </button>
            </div>
          </form>

          {/* Comments list display */}
          <div className="flex flex-col gap-5 mt-4">
            {comments.length === 0 ? (
              <div className="py-10 text-center">
                <p className="text-stone-400 dark:text-stone-500 font-serif italic text-xs">Hãy là người đầu tiên gieo lời bình luận tinh tế cho tác phẩm này.</p>
              </div>
            ) : (
              comments.map((comment) => (
                <div key={comment.id} className="flex flex-col gap-3">
                  
                  {/* Primary Comment Card */}
                  <div className="flex gap-3">
                    <img
                      src={comment.userAvatar}
                      alt={comment.userName}
                      referrerPolicy="no-referrer"
                      className="w-9 h-9 rounded-full object-cover mt-0.5"
                    />
                    <div className="flex-1 bg-stone-500/5 dark:bg-white/5 p-4 rounded-2xl relative">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-semibold text-stone-900 dark:text-white">
                          {comment.userName}
                        </span>
                        <span className="text-[10px] text-stone-400 font-mono">
                          {formatFriendlyDate(comment.createdAt)}
                        </span>
                      </div>
                      <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed font-sans">
                        {comment.content}
                      </p>

                      {/* Comment actions */}
                      <div className="flex items-center gap-4 mt-3 pt-2 border-t border-stone-200/10 text-[10.5px] font-semibold text-stone-500">
                        <button
                          onClick={() => onLikeComment(poem.id, comment.id)}
                          className={`flex items-center gap-1 transition-colors ${
                            comment.isLiked ? 'text-red-600' : 'hover:text-red-500'
                          }`}
                        >
                          <Heart className={`w-3.5 h-3.5 ${comment.isLiked ? 'fill-red-600 text-red-600' : ''}`} />
                          <span>{comment.likes} Thích</span>
                        </button>

                        <button
                          onClick={() => setReplyingCommentId(replyingCommentId === comment.id ? null : comment.id)}
                          className="flex items-center gap-1 hover:text-amber-800 transition-colors"
                        >
                          <Reply className="w-3.5 h-3.5" />
                          <span>Phản hồi</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Sub-Replies List */}
                  {comment.replies && comment.replies.length > 0 && (
                    <div className="pl-12 flex flex-col gap-3 border-l-2 border-stone-200/20 ml-4.5">
                      {comment.replies.map((reply) => (
                        <div key={reply.id} className="flex gap-2.5">
                          <img
                            src={reply.userAvatar}
                            alt={reply.userName}
                            referrerPolicy="no-referrer"
                            className="w-7.5 h-7.5 rounded-full object-cover"
                          />
                          <div className="flex-1 bg-stone-500/5 dark:bg-white/5 p-3 rounded-xl">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs font-semibold text-stone-900 dark:text-white">
                                {reply.userName}
                              </span>
                              <span className="text-[9px] text-stone-400 font-mono">
                                {formatFriendlyDate(reply.createdAt)}
                              </span>
                            </div>
                            <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed">
                              {reply.content}
                            </p>

                            <div className="mt-2 text-[9.5px] font-semibold text-stone-400">
                              <button
                                onClick={() => onLikeReply(poem.id, comment.id, reply.id)}
                                className={`flex items-center gap-1 transition-colors ${
                                  reply.isLiked ? 'text-red-600' : 'hover:text-red-500'
                                }`}
                              >
                                <Heart className={`w-3 h-3 ${reply.isLiked ? 'fill-red-600 text-red-600' : ''}`} />
                                <span>{reply.likes}</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Interactive Reply Form */}
                  {replyingCommentId === comment.id && (
                    <form
                      onSubmit={(e) => handleReplySubmit(comment.id, e)}
                      className="pl-12 flex gap-3 mt-1"
                    >
                      <input
                        type="text"
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder={`Phản hồi @${comment.userName}...`}
                        className="flex-1 h-9 px-3 rounded-lg text-xs bg-stone-100/60 dark:bg-stone-900/60 border border-stone-300/30 focus:border-amber-700/60 focus:outline-none text-stone-800 dark:text-stone-100"
                        autoFocus
                      />
                      <button
                        type="submit"
                        disabled={!replyText.trim()}
                        className="px-4 h-9 bg-stone-800 hover:bg-stone-950 text-white rounded-lg text-xs font-semibold transition-colors disabled:opacity-50"
                      >
                        Trả lời
                      </button>
                    </form>
                  )}

                </div>
              ))
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
