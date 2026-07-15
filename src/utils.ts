import React from 'react';

/**
 * Parses simple markdown strings into styled React components.
 * Supports headers (###, ##, #), bold (**), italics (*), bullet lists (-), and italic lines (*poem lines*).
 */
export function parseMarkdown(text: string): React.ReactNode[] {
  if (!text) return [];

  const lines = text.split('\n');
  return lines.map((line, idx) => {
    // Empty line
    if (line.trim() === '') {
      return React.createElement('div', { key: idx, className: 'h-2' });
    }

    // Headers
    if (line.startsWith('### ')) {
      return React.createElement(
        'h4',
        { key: idx, className: 'text-sm font-semibold text-amber-800 dark:text-amber-300 mt-4 mb-2 font-sans tracking-wide uppercase' },
        line.slice(4)
      );
    }
    if (line.startsWith('## ')) {
      return React.createElement(
        'h3',
        { key: idx, className: 'text-base font-bold text-amber-900 dark:text-amber-200 mt-5 mb-2 font-sans' },
        line.slice(3)
      );
    }
    if (line.startsWith('# ')) {
      return React.createElement(
        'h2',
        { key: idx, className: 'text-lg font-bold text-amber-950 dark:text-amber-100 mt-6 mb-3 font-sans border-b border-amber-200/50 pb-1' },
        line.slice(2)
      );
    }

    // Bullet points
    if (line.startsWith('- ') || line.startsWith('* ')) {
      const content = line.slice(2);
      return React.createElement(
        'li',
        { key: idx, className: 'ml-4 list-disc text-sm text-stone-700 dark:text-stone-300 mb-1 leading-relaxed' },
        renderInlineStyles(content)
      );
    }

    // Standard text or blockquote-like poem lines
    if (line.startsWith('> ')) {
      return React.createElement(
        'blockquote',
        { key: idx, className: 'border-l-2 border-amber-400 pl-3 italic text-stone-600 dark:text-stone-400 my-2 font-serif text-sm' },
        renderInlineStyles(line.slice(2))
      );
    }

    // Regular line
    return React.createElement(
      'p',
      { key: idx, className: 'text-sm text-stone-700 dark:text-stone-300 leading-relaxed mb-1.5' },
      renderInlineStyles(line)
    );
  });
}

function renderInlineStyles(text: string): React.ReactNode {
  // Regex to match **bold** and *italics*
  const parts: React.ReactNode[] = [];
  let currentText = text;
  let keyIdx = 0;

  // Pattern for **bold** or *italics*
  const regex = /(\*\*.*?\*\*|\*.*?\*)/g;
  const matches = currentText.split(regex);

  if (matches.length === 1) {
    return text;
  }

  return matches.map((part) => {
    keyIdx++;
    if (part.startsWith('**') && part.endsWith('**')) {
      return React.createElement(
        'strong',
        { key: keyIdx, className: 'font-semibold text-stone-900 dark:text-white' },
        part.slice(2, -2)
      );
    } else if (part.startsWith('*') && part.endsWith('*')) {
      return React.createElement(
        'em',
        { key: keyIdx, className: 'italic text-amber-900 dark:text-amber-300 font-serif' },
        part.slice(1, -1)
      );
    }
    return part;
  });
}

/**
 * Format timestamp to friendly Vietnamese duration
 */
export function formatFriendlyDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMins < 1) return 'Vừa xong';
    if (diffMins < 60) return `${diffMins} phút trước`;
    if (diffHours < 24) return `${diffHours} giờ trước`;
    if (diffDays < 7) return `${diffDays} ngày trước`;

    return date.toLocaleDateString('vi-VN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  } catch (e) {
    return 'Gần đây';
  }
}
