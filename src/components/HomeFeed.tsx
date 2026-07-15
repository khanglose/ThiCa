import React, { useState } from 'react';
import { Heart, MessageSquare, Share2, Bookmark, Sparkles, Award, ArrowRight, BookOpen, Compass } from 'lucide-react';
import type { Poem, User } from '../poetryTypes';
import { formatFriendlyDate } from '../utils';
import { TODAY_QUOTE, TRENDING_TAGS, CONTEST_BANNER, INITIAL_USERS } from '../data';

interface HomeFeedProps {
  poems: Poem[];
  onPoemSelect: (id: string) => void;
  onPoetSelect: (id: string) => void;
  onLikePoem: (id: string) => void;
  onBookmarkPoem: (id: string) => void;
  onScreenChange: (screen: string) => void;
}

export default function HomeFeed({
  poems,
  onPoemSelect,
  onPoetSelect,
  onLikePoem,
  onBookmarkPoem,
  onScreenChange
}: HomeFeedProps) {
  const [activeFeedTab, setActiveFeedTab] = useState<'latest' | 'trending' | 'recommended'>('latest');
  const [selectedTagFilter, setSelectedTagFilter] = useState<string | null>(null);

  // Filter poems based on tags and tabs
  const filteredPoems = poems
    .filter(poem => {
      if (!selectedTagFilter) return true;
      return poem.tags.map(t => t.toLowerCase()).includes(selectedTagFilter.replace('#', '').toLowerCase());
    })
    .sort((a, b) => {
      if (activeFeedTab === 'trending') {
        return b.likesCount - a.likesCount;
      }
      if (activeFeedTab === 'recommended') {
        return b.bookmarksCount - a.bookmarksCount;
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  const handleShare = (poem: Poem, e: React.MouseEvent) => {
    e.stopPropagation();
    const mockUrl = `${window.location.origin}/poem/${poem.id}`;
    navigator.clipboard.writeText(mockUrl);
    alert(`Đã sao chép liên kết tác phẩm "${poem.title}" vào khay nhớ tạm!`);
  };

  return (
    <div className="flex-1 min-w-0 grid grid-cols-1 lg:grid-cols-12 gap-8 p-4 md:p-8 bg-stone-50/30 overflow-y-auto">
      
      {/* Left major area (Main feeds) */}
      <div className="lg:col-span-8 flex flex-col gap-6">
        
        {/* Lời thơ hôm nay (Daily Quote Banner) */}
        <div className="relative w-full rounded-2xl overflow-hidden shadow-md border border-amber-900/10 h-48 md:h-56 group">
          {/* Daily banner image */}
          <img
            src="/src/assets/images/zen_poetry_banner_1784110485275.jpg"
            alt="Lời thơ hôm nay"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
          />
          {/* Glassmorphism Dark overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/80 via-stone-900/75 to-transparent flex flex-col justify-center p-6 md:p-8">
            <div className="max-w-md md:max-w-lg">
              <span className="flex items-center gap-1.5 text-amber-400 text-xs font-semibold tracking-wider uppercase font-sans mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                Lời thơ hôm nay
              </span>
              <p className="text-base md:text-xl font-serif italic text-stone-100 font-light leading-relaxed mb-3">
                "{TODAY_QUOTE.quote}"
              </p>
              <p className="text-xs text-stone-300 font-sans tracking-wide">
                — <span className="font-semibold text-amber-300">{TODAY_QUOTE.author}</span>, trích <span className="italic">"{TODAY_QUOTE.poemSource}"</span>
              </p>
            </div>
          </div>
        </div>

        {/* Tab triggers & tag info */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200/60 pb-3">
          <div className="flex gap-2 p-1 bg-stone-100 rounded-xl w-fit">
            {[
              { id: 'latest', label: 'Mới nhất' },
              { id: 'trending', label: 'Xu hướng' },
              { id: 'recommended', label: 'Gợi ý' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveFeedTab(tab.id as any);
                  setSelectedTagFilter(null);
                }}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${
                  activeFeedTab === tab.id && !selectedTagFilter
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {selectedTagFilter && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-stone-500">Đang lọc theo thẻ:</span>
              <span className="px-3 py-1 bg-amber-50 text-amber-800 text-xs font-semibold rounded-full border border-amber-200/50 flex items-center gap-1.5">
                {selectedTagFilter}
                <button
                  onClick={() => setSelectedTagFilter(null)}
                  className="hover:bg-amber-100 rounded-full w-4 h-4 flex items-center justify-center text-[10px]"
                >
                  ✕
                </button>
              </span>
            </div>
          )}
        </div>

        {/* Feed List of Poem Cards */}
        <div className="flex flex-col gap-5">
          {filteredPoems.length === 0 ? (
            <div className="py-16 text-center bg-white rounded-2xl border border-stone-100">
              <p className="text-stone-400 font-serif italic text-sm">Chưa có tác phẩm nào phù hợp với bộ lọc này.</p>
            </div>
          ) : (
            filteredPoems.map((poem) => {
              const previewLines = poem.content.split('\n').slice(0, 3).join('\n');
              return (
                <article
                  key={poem.id}
                  onClick={() => onPoemSelect(poem.id)}
                  className="bg-white hover:bg-stone-50/40 rounded-2xl p-6 border border-stone-200/60 shadow-sm hover:shadow-md transition-all duration-300 group cursor-pointer flex flex-col gap-4 relative"
                >
                  {/* Card Header (Author info) */}
                  <div className="flex items-center justify-between" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => onPoetSelect(poem.authorId)}
                      className="flex items-center gap-3 text-left group"
                    >
                      <img
                        src={poem.authorAvatar}
                        alt={poem.authorName}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-full object-cover border border-amber-950/10"
                      />
                      <div className="flex flex-col">
                        <span className="text-xs font-semibold text-stone-900 group-hover:text-amber-800 transition-colors flex items-center gap-1">
                          {poem.authorName}
                          {poem.authorId === 'current_user_1' && (
                            <span className="bg-amber-100 text-amber-800 text-[9px] px-1.5 py-0.2 rounded-full">Bạn</span>
                          )}
                        </span>
                        <span className="text-[10px] text-stone-400">{formatFriendlyDate(poem.createdAt)}</span>
                      </div>
                    </button>

                    <span className="px-2.5 py-1 bg-stone-50 group-hover:bg-white border border-stone-100 group-hover:border-stone-200 text-stone-500 rounded-lg text-[10px] font-semibold font-mono tracking-wide uppercase transition-colors">
                      {poem.genre}
                    </span>
                  </div>

                  {/* Card Body (Poem Text Preview) */}
                  <div className="flex flex-col gap-2.5">
                    <h3 className="text-lg font-serif font-bold text-stone-900 group-hover:text-amber-900 transition-colors">
                      {poem.title}
                    </h3>
                    <div className="text-sm text-stone-700 font-serif italic pl-4 border-l border-amber-200/60 whitespace-pre-line leading-relaxed tracking-wide">
                      {previewLines}
                      <p className="text-xs text-amber-700 font-sans font-medium mt-2 group-hover:underline flex items-center gap-1">
                        Đọc đầy đủ <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </p>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1" onClick={(e) => e.stopPropagation()}>
                    {poem.tags.map(tag => (
                      <button
                        key={tag}
                        onClick={() => setSelectedTagFilter(`#${tag}`)}
                        className="px-2.5 py-0.5 bg-stone-50 hover:bg-amber-50 border border-stone-200/50 hover:border-amber-200/60 rounded-full text-[10.5px] text-stone-500 hover:text-amber-800 transition-colors"
                      >
                        #{tag}
                      </button>
                    ))}
                  </div>

                  {/* Card Footer (Interactions count) */}
                  <div
                    className="flex items-center justify-between border-t border-stone-100 pt-3.5 text-stone-400 text-xs font-medium"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center gap-4">
                      {/* Like button */}
                      <button
                        onClick={() => onLikePoem(poem.id)}
                        className={`flex items-center gap-1.5 py-1 px-2 rounded-lg transition-colors group/btn ${
                          poem.isLiked
                            ? 'text-red-600 bg-red-50/50'
                            : 'hover:text-red-600 hover:bg-stone-100/80'
                        }`}
                      >
                        <Heart className={`w-4 h-4 transition-transform duration-200 active:scale-125 ${poem.isLiked ? 'fill-red-600' : ''}`} />
                        <span>{poem.likesCount}</span>
                      </button>

                      {/* Comment button */}
                      <button
                        onClick={() => onPoemSelect(poem.id)}
                        className="flex items-center gap-1.5 py-1 px-2 rounded-lg hover:text-amber-800 hover:bg-stone-100/80 transition-colors group/btn"
                      >
                        <MessageSquare className="w-4 h-4 group-hover/btn:scale-105 transition-transform" />
                        <span>{poem.commentsCount}</span>
                      </button>

                      {/* Share button */}
                      <button
                        onClick={(e) => handleShare(poem, e)}
                        className="flex items-center gap-1.5 py-1 px-2 rounded-lg hover:text-amber-800 hover:bg-stone-100/80 transition-colors group/btn"
                      >
                        <Share2 className="w-4 h-4 group-hover/btn:scale-105 transition-transform" />
                        <span className="hidden sm:inline">Chia sẻ</span>
                      </button>
                    </div>

                    {/* Bookmark button */}
                    <button
                      onClick={() => onBookmarkPoem(poem.id)}
                      className={`p-1.5 rounded-lg transition-colors ${
                        poem.isBookmarked
                          ? 'text-amber-700 bg-amber-50'
                          : 'hover:text-amber-800 hover:bg-stone-100/80'
                      }`}
                      title={poem.isBookmarked ? 'Bỏ lưu' : 'Lưu tác phẩm'}
                    >
                      <Bookmark className={`w-4 h-4 ${poem.isBookmarked ? 'fill-amber-700' : ''}`} />
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>

      {/* Right sidebars (Desktop widgets) */}
      <div className="lg:col-span-4 hidden lg:flex flex-col gap-6">
        
        {/* Cuộc thi thơ (Contest Banner Widget) */}
        <div className="bg-gradient-to-br from-amber-900 to-amber-950 text-white rounded-2xl p-5 border border-amber-950 shadow-md flex flex-col gap-4">
          <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-300">
            <Award className="w-4 h-4" />
            Sự kiện tâm điểm
          </span>
          <div className="flex flex-col gap-1.5">
            <h4 className="text-base font-serif font-bold text-stone-100">
              {CONTEST_BANNER.title}
            </h4>
            <p className="text-xs text-stone-300 font-light leading-relaxed">
              {CONTEST_BANNER.description}
            </p>
          </div>
          <div className="bg-amber-950/40 p-3 rounded-xl border border-amber-800/20">
            <p className="text-[11px] text-stone-200">
              <span className="font-semibold text-amber-300">Giải thưởng:</span> {CONTEST_BANNER.prize}
            </p>
            <p className="text-[10px] text-stone-400 mt-1">
              ⌛ {CONTEST_BANNER.deadline}
            </p>
          </div>
          <button
            onClick={() => onScreenChange('write')}
            className="w-full py-2.5 px-4 bg-amber-400 hover:bg-amber-300 text-stone-900 rounded-xl text-xs font-bold tracking-wide transition-all duration-300 text-center hover:shadow-lg hover:shadow-amber-400/10"
          >
            Sáng tác gửi bài dự thi
          </button>
        </div>

        {/* Trending Tags Widget */}
        <div className="bg-white rounded-2xl p-5 border border-stone-200/60 shadow-sm flex flex-col gap-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-stone-800 flex items-center gap-1.5 border-b border-stone-100 pb-2">
            <Compass className="w-4 h-4 text-amber-700" />
            Chủ đề đang nổi
          </h4>
          <div className="flex flex-col gap-1">
            {TRENDING_TAGS.map(tag => (
              <button
                key={tag.name}
                onClick={() => setSelectedTagFilter(tag.name)}
                className="flex items-center justify-between text-xs py-2 px-3 rounded-lg hover:bg-stone-50 hover:text-amber-800 text-left transition-colors"
              >
                <span className="font-semibold text-stone-700">{tag.name}</span>
                <span className="text-stone-400 font-mono text-[10px]">{tag.count} lượt đọc</span>
              </button>
            ))}
          </div>
        </div>

        {/* Recommended Poets (Gợi ý thi sĩ) */}
        <div className="bg-white rounded-2xl p-5 border border-stone-200/60 shadow-sm flex flex-col gap-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-stone-800 flex items-center gap-1.5 border-b border-stone-100 pb-2">
            <BookOpen className="w-4 h-4 text-amber-700" />
            Thi sĩ gợi ý
          </h4>
          <div className="flex flex-col gap-3.5">
            {INITIAL_USERS.filter(u => u.id !== 'current_user_1').slice(0, 3).map((poet) => (
              <div key={poet.id} className="flex items-center justify-between">
                <button
                  onClick={() => onPoetSelect(poet.id)}
                  className="flex items-center gap-3 text-left hover:opacity-85 group"
                >
                  <img
                    src={poet.avatar}
                    alt={poet.displayName}
                    referrerPolicy="no-referrer"
                    className="w-9 h-9 rounded-full object-cover border border-amber-950/5"
                  />
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-stone-800 group-hover:text-amber-800 transition-colors">
                      {poet.displayName}
                    </span>
                    <span className="text-[10px] text-stone-400 font-mono">@{poet.username}</span>
                  </div>
                </button>
                <button
                  onClick={() => alert(`Đang theo dõi thi sĩ ${poet.displayName}!`)}
                  className="px-3 py-1 bg-amber-50 hover:bg-amber-800 text-amber-800 hover:text-white border border-amber-100/50 rounded-lg text-[10.5px] font-semibold transition-all duration-200"
                >
                  Theo dõi
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
