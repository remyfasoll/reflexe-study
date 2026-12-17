import React, { useState, useRef, useEffect } from 'react';
import katex from 'katex';
import type { GlossaryEntry } from '../types/schema';

interface RichTextProps {
  text: string;
  glossary?: Record<string, GlossaryEntry>;
  className?: string;
}

interface TooltipWordProps {
  entry: GlossaryEntry;
  displayLabel?: string;
}

const TooltipWord: React.FC<TooltipWordProps> = ({ entry, displayLabel }) => {
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const wrapperRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!pinned) return;
    const handleOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setPinned(false);
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [pinned]);

  const isVisible = open || pinned;

  return (
    <span
      ref={wrapperRef}
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => {
        if (!pinned) setOpen(false);
      }}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setPinned((p) => !p);
          setOpen(true);
        }}
        className="inline cursor-help border-b border-dashed border-[#3B5BDB]/60 font-medium text-[#2B44B8] transition-colors hover:border-[#3B5BDB] hover:bg-[#EEF2FF] rounded-[3px] px-0.5 -mx-0.5 focus:outline-none focus:ring-2 focus:ring-[#3B5BDB]/30"
        aria-label={`Définition de ${entry.term}`}
      >
        {displayLabel ?? entry.term}
      </button>

      {isVisible && (
        <span
          role="tooltip"
          className="absolute bottom-full left-1/2 z-50 mb-2 w-60 max-w-[82vw] -translate-x-1/2 rounded-xl border border-[#E2E0D8] bg-[#1C1B18] px-3.5 py-2.5 text-left text-[13px] leading-snug text-[#F8F7F4] shadow-lg animate-fade-slide pointer-events-auto"
        >
          <span className="block font-semibold text-[#A5B4FC] mb-0.5 text-[12px] tracking-wide uppercase">
            {entry.term}
          </span>
          <span className="block font-normal text-[#F1F0EC]">{entry.shortDef}</span>
          <span className="absolute left-1/2 top-full -translate-x-1/2 border-[6px] border-transparent border-t-[#1C1B18]" />
        </span>
      )}
    </span>
  );
};

function renderMathInline(latex: string): string {
  try {
    return katex.renderToString(latex, {
      throwOnError: false,
      displayMode: false,
      strict: false,
    });
  } catch {
    return latex;
  }
}

/**
 * Renders rich inline text supporting:
 * - $...$ for inline KaTeX math
 * - {{key}} or {{key|custom label}} for interactive glossary tooltips
 * - **text** for bold emphasis
 */
export const RichText: React.FC<RichTextProps> = ({ text, glossary = {}, className }) => {
  // Split on $...$, {{...}}, or **...**
  const tokenRegex = /(\$[^$]+\$|\{\{[^}]+\}\}|\*\*[^*]+\*\*)/g;
  const parts = text.split(tokenRegex);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (!part) return null;

        // Inline KaTeX math
        if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
          const latex = part.slice(1, -1);
          return (
            <span
              key={idx}
              className="inline-block align-baseline mx-0.5"
              dangerouslySetInnerHTML={{ __html: renderMathInline(latex) }}
            />
          );
        }

        // Glossary tooltip: {{key}} or {{key|label}}
        if (part.startsWith('{{') && part.endsWith('}}')) {
          const inner = part.slice(2, -2);
          const [rawKey, customLabel] = inner.split('|');
          const key = rawKey.trim();
          const entry = glossary[key];
          if (entry) {
            return (
              <TooltipWord
                key={idx}
                entry={entry}
                displayLabel={customLabel?.trim()}
              />
            );
          }
          return <span key={idx}>{customLabel?.trim() ?? key}</span>;
        }

        // Bold text
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return (
            <strong key={idx} className="font-semibold text-[#1C1B18]">
              {part.slice(2, -2)}
            </strong>
          );
        }

        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
};
