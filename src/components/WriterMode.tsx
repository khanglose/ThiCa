import React, { useState, useEffect } from 'react';
import { PenTool, Sparkles, Send, Trash2, ArrowLeft, Bookmark, Tag, Check, Eye, HelpCircle } from 'lucide-react';
import type { User, Poem } from '../poetryTypes';
import { parseMarkdown } from '../utils';

interface WriterModeProps {
  currentUser: User;
  onPublish: (poemData: Partial<Poem>) => void;
  onCancel: () => void;
}

export default function WriterMode({ currentUser, onPublish, onCancel }: WriterModeProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [genre, setGenre] = useState('Tự do');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [lastSaved, setLastSaved] = useState<string>('');

  // AI assistant states
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiFeedback, setAiFeedback] = useState<string>('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Auto-save simulation
  useEffect(() => {
    if (content.trim()) {
      const timer = setTimeout(() => {
        const now = new Date();
        setLastSaved(now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }));
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [title, content, genre, tags]);

  const handleAddTag = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tagInput.trim()) return;
    const cleanTag = tagInput.trim().replace('#', '');
    if (!tags.includes(cleanTag)) {
      setTags([...tags, cleanTag]);
    }
    setTagInput('');
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  const handlePublish = () => {
    if (!title.trim() || !content.trim()) {
      alert('Vui lòng điền đầy đủ tiêu đề và nội dung bài thơ.');
      return;
    }
    onPublish({
      title: title.trim(),
      content: content.trim(),
      genre,
      tags: tags.length > 0 ? tags : ['TựDo']
    });
  };

  // Function to call our Express Gemini AI poetry assistant route
  const getAiAssistantResponse = async (customPrompt?: string) => {
    const activePrompt = customPrompt || aiPrompt || 'Nhận xét luật bằng trắc và đề xuất sửa vần câu thơ';
    if (!activePrompt.trim()) return;

    setIsAiLoading(true);
    setAiFeedback('');

    try {
      const response = await fetch('/api/poetry-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          genre,
          content,
          prompt: activePrompt
        })
      });

      const data = await response.json();
      if (data.success) {
        setAiFeedback(data.text);
      } else {
        setAiFeedback(`**Lỗi hệ thống**: ${data.error || 'Không thể liên lạc được trợ lý thơ AI.'}`);
      }
    } catch (err) {
      setAiFeedback('**Lỗi kết nối**: Không thể gửi yêu cầu đến máy chủ trợ lý. Vui lòng thử lại sau.');
    } finally {
      setIsAiLoading(false);
      setAiPrompt('');
    }
  };

  const aiPresetPrompts = [
    { label: 'Kiểm tra Luật Bằng - Trắc', text: 'Hãy rà soát luật bằng trắc, niêm luật của từng câu thơ và chỉ ra chỗ cần điều chỉnh thích hợp.' },
    { label: 'Gợi ý Vần Tiếp Theo', text: 'Hãy đưa ra gợi ý gieo vần chân tinh tế để tôi viết tiếp những câu tiếp theo sao cho mượt mà nhất.' },
    { label: 'Phân tích Ý Cảnh & Cảm xúc', text: 'Hãy phân tích nghệ thuật, ý cảnh, nhịp cảm xúc chủ đạo của bài thơ hiện tại.' },
    { label: 'Viết tiếp một câu thơ nhịp nhàng', text: 'Dựa trên ý thơ hiện tại, hãy viết tiếp dăm ba câu nối tiếp đầy uyển chuyển.' }
  ];

  return (
    <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 bg-stone-100/30 overflow-hidden h-[calc(100vh-4.5rem)] font-sans">
      
      {/* Left side editor panel */}
      <div className="lg:col-span-7 flex flex-col p-4 md:p-8 overflow-y-auto border-r border-stone-200/50">
        
        {/* Editor head controller */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onCancel}
            className="flex items-center gap-2 text-xs font-semibold py-2 px-3 hover:bg-stone-100 rounded-xl transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Trở về
          </button>

          <div className="flex items-center gap-2.5">
            {lastSaved && (
              <span className="text-[10px] text-stone-400 font-medium">
                ✓ Tự động lưu nháp: {lastSaved}
              </span>
            )}
            <button
              onClick={handlePublish}
              disabled={!title.trim() || !content.trim()}
              className="px-5 py-2.5 bg-gradient-to-r from-amber-700 to-amber-800 hover:from-amber-800 hover:to-amber-950 text-white rounded-xl text-xs font-bold tracking-wide transition-all shadow shadow-amber-900/15 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Đăng tải tác phẩm
            </button>
          </div>
        </div>

        {/* Paper Drafting Space */}
        <div className="bg-[#FAF8F5] border border-stone-200/80 rounded-2xl shadow-sm p-6 md:p-8 flex flex-col gap-5 min-h-[450px]">
          
          {/* Genre & Meta Select */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200/30 pb-4">
            <div className="flex items-center gap-2">
              <span className="text-xs text-stone-400 font-semibold uppercase tracking-wider">Thể thơ lý tưởng:</span>
              <select
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                className="bg-white border border-stone-200 focus:border-amber-700/60 rounded-xl px-3 py-1.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500/5 text-stone-800 cursor-pointer"
              >
                {['Tự do', 'Lục bát', 'Thất ngôn', 'Haiku Việt', 'Ngũ ngôn', 'Song thất lục bát'].map(form => (
                  <option key={form} value={form}>{form}</option>
                ))}
              </select>
            </div>
            
            <div className="text-[11px] text-stone-400 font-mono">
              {content.split(/\s+/).filter(Boolean).length} từ | {content.length} ký tự
            </div>
          </div>

          {/* Title Draft input */}
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Đặt tiêu đề cho bản thảo..."
            className="w-full text-2xl md:text-3xl font-serif font-bold focus:outline-none placeholder-stone-300 border-none bg-transparent text-stone-900"
          />

          {/* Core Content Drafting Area */}
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Nắng rớt bên thềm vạt cỏ khô...&#10;Gieo vần thơ, vẽ nét hoài niệm bâng khuâng..."
            className="w-full flex-1 min-h-[300px] text-sm md:text-base font-serif italic leading-loose tracking-wide focus:outline-none placeholder-stone-300 resize-none border-none bg-transparent text-stone-800"
          />

          {/* Tag addition segment */}
          <div className="border-t border-stone-200/30 pt-4 flex flex-col gap-3">
            <form onSubmit={handleAddTag} className="flex gap-2.5 max-w-sm">
              <div className="relative flex-1">
                <Tag className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  placeholder="Thêm thẻ (nhấn Enter)..."
                  className="w-full h-8 pl-8 pr-3 bg-stone-100 border border-stone-200 focus:border-amber-700/60 rounded-lg text-xs focus:outline-none text-stone-800"
                />
              </div>
              <button
                type="submit"
                className="px-3 h-8 border border-stone-200 text-stone-500 hover:text-stone-800 hover:bg-stone-100 rounded-lg text-xs font-semibold"
              >
                Thêm
              </button>
            </form>

            <div className="flex flex-wrap gap-1.5">
              {tags.map(tag => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 bg-amber-50 text-amber-800 text-[10.5px] font-semibold border border-amber-200/50 rounded-full flex items-center gap-1.5"
                >
                  #{tag}
                  <button
                    onClick={() => handleRemoveTag(tag)}
                    className="hover:bg-amber-100 rounded-full w-3.5 h-3.5 flex items-center justify-center"
                  >
                    ✕
                  </button>
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Right side AI assistant drawer panel */}
      <div className="lg:col-span-5 bg-stone-900 text-white flex flex-col h-full overflow-hidden">
        
        {/* Assistant Header */}
        <div className="p-5 border-b border-stone-800 bg-stone-950 flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-700 flex items-center justify-center text-white">
            <Sparkles className="w-4.5 h-4.5" />
          </div>
          <div className="flex flex-col">
            <h3 className="text-sm font-semibold tracking-wide">Trợ lý Thơ AI (Thi Sĩ Gemini)</h3>
            <span className="text-[10px] text-stone-400 font-medium">Tham vấn niêm luật & cảm xúc thơ ca</span>
          </div>
        </div>

        {/* Interaction Body segment */}
        <div className="flex-1 p-5 overflow-y-auto flex flex-col gap-5">
          
          {/* Preset Helper Triggers */}
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-bold tracking-wider text-stone-500 uppercase">Yêu cầu nhanh dành cho Trợ lý</span>
            <div className="grid grid-cols-2 gap-2">
              {aiPresetPrompts.map(p => (
                <button
                  key={p.label}
                  onClick={() => getAiAssistantResponse(p.text)}
                  disabled={isAiLoading || !content.trim()}
                  className="p-3 text-left bg-stone-800/50 hover:bg-stone-800 text-stone-200 rounded-xl border border-stone-800 text-[10.5px] leading-snug transition-all disabled:opacity-50 disabled:hover:bg-stone-800/50 cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* AI Response Display area */}
          <div className="flex-1 min-h-[180px] bg-stone-950/50 rounded-2xl border border-stone-800 p-5 overflow-y-auto flex flex-col gap-3">
            {isAiLoading ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-3">
                <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
                <p className="text-[11px] text-stone-400 font-serif italic">Mài mực khai bút, đang suy ngẫm hồn thơ...</p>
              </div>
            ) : aiFeedback ? (
              <div className="prose prose-invert prose-stone font-sans leading-relaxed text-xs">
                {parseMarkdown(aiFeedback)}
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-6 border border-dashed border-stone-800 rounded-xl">
                <HelpCircle className="w-8 h-8 text-stone-600 mb-2.5" />
                <p className="text-[11px] text-stone-400 font-light max-w-xs">
                  Điền bản thảo bên cạnh và chọn một yêu cầu nhanh hoặc nhập câu hỏi bên dưới để tham vấn luật thơ, niêm luật từ Trợ lý AI.
                </p>
              </div>
            )}
          </div>

        </div>

        {/* Custom AI prompt input bar at bottom */}
        <div className="p-4 bg-stone-950 border-t border-stone-800">
          <div className="relative flex items-center">
            <input
              type="text"
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder={isAiLoading ? 'Đang phân tích...' : 'Ví dụ: Đổi câu cuối thành thể lục bát phong cảnh...'}
              disabled={isAiLoading || !content.trim()}
              className="w-full h-10 pl-4 pr-12 bg-stone-800 border border-stone-700 focus:border-amber-600 focus:outline-none rounded-xl text-xs text-stone-100 disabled:opacity-60"
            />
            <button
              onClick={() => getAiAssistantResponse()}
              disabled={isAiLoading || !aiPrompt.trim() || !content.trim()}
              className="absolute right-1.5 w-7.5 h-7.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:hover:bg-amber-500 text-stone-950 rounded-lg flex items-center justify-center transition-all cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
