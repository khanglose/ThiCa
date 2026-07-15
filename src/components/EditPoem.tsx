import React, { useState } from 'react';
import { ArrowLeft, AlignCenter, AlignLeft, AlignRight, ImageIcon, Tag, Plus, Check, Trash2, Heart, MessageSquare } from 'lucide-react';
import type { Poem } from '../poetryTypes';

interface EditPoemProps {
  poem: Poem;
  onSave: (poemId: string, updatedData: Partial<Poem>) => void;
  onDelete: (poemId: string) => void;
  onCancel: () => void;
}

export default function EditPoem({ poem, onSave, onDelete, onCancel }: EditPoemProps) {
  const [title, setTitle] = useState(poem.title);
  const [content, setContent] = useState(poem.content);
  const [genre, setGenre] = useState(poem.genre);
  const [tags, setTags] = useState<string[]>(poem.tags || []);
  const [newTag, setNewTag] = useState('');
  const [showAddTag, setShowAddTag] = useState(false);
  const [align, setAlign] = useState<'left' | 'center' | 'right'>('center');

  const handleAddTagSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag('');
    }
    setShowAddTag(false);
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  const handleSave = () => {
    if (!title.trim() || !content.trim()) {
      alert('Vui lòng điền tiêu đề và nội dung bài thơ!');
      return;
    }
    onSave(poem.id, {
      title: title.trim(),
      content: content.trim(),
      genre,
      tags
    });
  };

  // Convert poem's ID into a printable draft number (e.g. poem_1234 -> 042)
  const getDraftNumber = () => {
    const rawId = poem.id.replace(/\D/g, '');
    if (!rawId) return '042';
    const num = parseInt(rawId) % 1000;
    return num.toString().padStart(3, '0');
  };

  return (
    <div className="flex-1 bg-[#FAF8F5] overflow-y-auto font-sans min-h-[calc(100vh-4.5rem)] pb-20">
      
      {/* Sticky Header */}
      <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-stone-200/60 px-4 md:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onCancel}
            className="p-2 hover:bg-stone-100 rounded-full transition-colors cursor-pointer"
            title="Quay lại"
          >
            <ArrowLeft className="w-5 h-5 text-stone-600" />
          </button>
          <div>
            <h1 className="text-lg font-serif font-bold text-stone-900">Chỉnh sửa bài thơ</h1>
            <p className="text-[10px] text-amber-800 uppercase tracking-widest font-bold font-mono">
              BẢN THẢO SỐ {getDraftNumber()}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-stone-400 font-mono">
          <span className="flex items-center gap-1">
            <Heart className="w-3.5 h-3.5" /> {poem.likesCount} Thích
          </span>
          <span className="opacity-40">•</span>
          <span className="flex items-center gap-1">
            <MessageSquare className="w-3.5 h-3.5" /> {poem.commentsCount} Bình luận
          </span>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 mt-6 flex flex-col gap-6">
        
        {/* Editor Main Canvas Container */}
        <div className="bg-white rounded-3xl border border-stone-200/60 shadow-md p-6 sm:p-8 flex flex-col gap-6 relative">
          
          {/* Center alignment and Image floats control buttons */}
          <div className="absolute right-4 top-4 flex flex-col sm:flex-row gap-1.5 p-1 bg-stone-100 rounded-xl border border-stone-200/50">
            <button
              onClick={() => setAlign('left')}
              className={`p-1.5 rounded-lg transition-all cursor-pointer ${align === 'left' ? 'bg-white shadow text-amber-800' : 'text-stone-400 hover:text-stone-700'}`}
              title="Căn trái"
            >
              <AlignLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setAlign('center')}
              className={`p-1.5 rounded-lg transition-all cursor-pointer ${align === 'center' ? 'bg-white shadow text-amber-800' : 'text-stone-400 hover:text-stone-700'}`}
              title="Căn giữa"
            >
              <AlignCenter className="w-4 h-4" />
            </button>
            <button
              onClick={() => setAlign('right')}
              className={`p-1.5 rounded-lg transition-all cursor-pointer ${align === 'right' ? 'bg-white shadow text-amber-800' : 'text-stone-400 hover:text-stone-700'}`}
              title="Căn phải"
            >
              <AlignRight className="w-4 h-4" />
            </button>
            <div className="w-[1px] bg-stone-200 my-1 self-stretch hidden sm:block" />
            <button
              onClick={() => alert('Chèn hình ảnh minh họa sẽ khả dụng trong phiên bản đồng bộ đám mây!')}
              className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 transition-all cursor-pointer"
              title="Chèn ảnh họa thủy mặc"
            >
              <ImageIcon className="w-4 h-4" />
            </button>
          </div>

          {/* Title Editor */}
          <div className="flex flex-col gap-1 pr-24">
            <span className="text-[9px] font-bold uppercase tracking-wider text-stone-400">Tiêu đề tác phẩm</span>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Nhập tựa đề..."
              className="w-full text-2xl font-serif font-bold text-stone-800 focus:outline-none border-b border-transparent focus:border-stone-200 pb-1"
            />
          </div>

          {/* Genre Selection */}
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">Thể loại:</span>
            <select
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              className="text-xs bg-stone-50 border border-stone-200/80 rounded-lg px-2.5 py-1 text-stone-700 focus:outline-none font-semibold cursor-pointer"
            >
              <option value="Thơ lục bát">Thơ lục bát</option>
              <option value="Thơ thất ngôn">Thơ thất ngôn</option>
              <option value="Thơ bốn chữ">Thơ bốn chữ</option>
              <option value="Thơ tự do">Thơ tự do</option>
              <option value="Haiku">Haiku</option>
            </select>
          </div>

          {/* Parchment styled Writing Canvas with real repeating lined notebook background */}
          <div className="relative rounded-2xl overflow-hidden border border-[#E9E4DC] bg-[#FDFBF7] p-6 sm:p-8 min-h-[350px]">
            {/* Lined Background Overlay */}
            <div 
              className="absolute inset-0 pointer-events-none opacity-40"
              style={{
                background: 'linear-gradient(rgba(0,0,0,0) 0%, rgba(0,0,0,0) 95%, #8b5a2b 95%, #8b5a2b 100%)',
                backgroundSize: '100% 36px',
                paddingTop: '8px'
              }}
            />

            {/* Custom Interactive Writing Area */}
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Khởi đầu dòng cảm xúc ở đây..."
              rows={12}
              style={{
                lineHeight: '36px',
                textAlign: align,
              }}
              className="w-full h-full bg-transparent border-none focus:outline-none focus:ring-0 font-serif italic text-stone-800 text-sm md:text-base relative z-10 resize-none leading-[36px]"
            />
          </div>

          {/* Tags list block & Add custom tags */}
          <div className="flex flex-col gap-2.5 border-t border-stone-100 pt-5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 flex items-center gap-1">
              <Tag className="w-3 h-3" />
              <span>Nhãn dán (Từ khóa)</span>
            </span>

            <div className="flex flex-wrap gap-1.5 items-center">
              {tags.map(tag => (
                <span
                  key={tag}
                  className="px-2.5 py-1 bg-stone-50 hover:bg-red-50 text-stone-600 hover:text-red-600 text-[10.5px] font-medium rounded-lg border border-stone-200/60 transition-colors flex items-center gap-1 group cursor-pointer"
                  onClick={() => handleRemoveTag(tag)}
                  title="Nhấp để xóa nhãn này"
                >
                  <span>#{tag}</span>
                  <span className="text-stone-300 group-hover:text-red-400 transition-colors">×</span>
                </span>
              ))}

              {showAddTag ? (
                <form onSubmit={handleAddTagSubmit} className="flex items-center gap-1.5">
                  <input
                    type="text"
                    required
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    placeholder="Tên nhãn..."
                    className="h-7 px-2 border border-stone-300 focus:border-amber-700 rounded-lg text-[10.5px] focus:outline-none w-24 text-stone-800 font-medium"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="h-7 px-2.5 bg-amber-700 text-white rounded-lg text-[10.5px] font-bold"
                  >
                    Thêm
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddTag(false)}
                    className="h-7 px-2 text-stone-400 hover:text-stone-600 text-xs font-semibold"
                  >
                    Hủy
                  </button>
                </form>
              ) : (
                <button
                  onClick={() => setShowAddTag(true)}
                  className="px-2.5 py-1 border border-dashed border-stone-300 hover:border-amber-800 hover:bg-amber-50 text-stone-400 hover:text-amber-800 text-[10.5px] font-semibold rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>Thêm nhãn</span>
                </button>
              )}
            </div>
          </div>

        </div>

        {/* Action Button Row exactly matching the screenshot style */}
        <div className="flex items-center justify-between border-t border-stone-200/50 pt-6">
          <button
            onClick={() => {
              if (confirm('Bạn có chắc chắn muốn xóa bài thơ này vĩnh viễn khỏi Thi Nhạc? Thao tác này không thể hoàn tác.')) {
                onDelete(poem.id);
              }
            }}
            className="px-4 py-2.5 bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer active:scale-95"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Xóa bài</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={onCancel}
              className="px-5 py-2.5 border border-stone-200 hover:bg-stone-50 text-stone-700 rounded-xl text-xs font-semibold transition-all cursor-pointer"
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

    </div>
  );
}
