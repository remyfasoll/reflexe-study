import React, { useState, useRef, useEffect } from 'react';
import { X, Delete, Copy, Check } from 'lucide-react';

interface MiniCalculatorProps {
  onClose: () => void;
}

function safeEvaluate(expr: string): number | null {
  const cleaned = expr
    .replace(/,/g, '.')
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/%/g, '/100')
    .trim();

  if (!cleaned) return null;
  // Strictly allow only numbers, operators, parentheses, decimals, and spaces
  if (!/^[0-9+\-*/().\s^]+$/.test(cleaned)) return null;

  try {
    const jsExpr = cleaned.replace(/\^/g, '**');
    const result = Function(`"use strict"; return (${jsExpr});`)();
    if (typeof result === 'number' && Number.isFinite(result)) {
      return result;
    }
    return null;
  } catch {
    return null;
  }
}

function formatNumber(n: number): string {
  if (Math.abs(n) >= 1e9 || (Math.abs(n) > 0 && Math.abs(n) < 1e-6)) {
    return n.toExponential(4);
  }
  const rounded = Math.round(n * 1e6) / 1e6;
  return rounded.toLocaleString('fr-FR', { maximumFractionDigits: 6 });
}

const KEYS = [
  ['(', ')', '%', '÷'],
  ['7', '8', '9', '×'],
  ['4', '5', '6', '−'],
  ['1', '2', '3', '+'],
  ['0', '.', 'C', '='],
];

export const MiniCalculator: React.FC<MiniCalculatorProps> = ({ onClose }) => {
  const [expr, setExpr] = useState('');
  const [history, setHistory] = useState<{ expr: string; res: string }[]>([]);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const liveVal = safeEvaluate(expr);

  const commit = () => {
    if (liveVal === null) return;
    const formatted = formatNumber(liveVal);
    setHistory((prev) => [{ expr, res: formatted }, ...prev].slice(0, 3));
    setExpr(String(Math.round(liveVal * 1e6) / 1e6));
  };

  const handleKey = (k: string) => {
    if (k === 'C') {
      setExpr('');
      return;
    }
    if (k === '=') {
      commit();
      return;
    }
    setExpr((prev) => prev + k);
    inputRef.current?.focus();
  };

  const copyResult = () => {
    if (liveVal === null) return;
    navigator.clipboard?.writeText(formatNumber(liveVal));
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div
      className="fixed inset-x-4 bottom-4 sm:inset-x-auto sm:bottom-auto sm:right-6 sm:top-16 z-50 sm:w-72 rounded-2xl border border-[#E2E0D8] bg-white p-4 shadow-2xl animate-fade-slide"
      onKeyDown={(e) => e.stopPropagation()}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#66635B]">
          Calculatrice rapide
        </span>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg p-1 text-[#66635B] hover:bg-[#F3F2EE] hover:text-[#1C1B18] transition-colors"
          aria-label="Fermer la calculatrice"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Expression display */}
      <div className="rounded-xl border border-[#E6E4DD] bg-[#FAF9F6] px-3 py-2.5 mb-3">
        <div className="flex items-center gap-1.5">
          <input
            ref={inputRef}
            type="text"
            value={expr}
            onChange={(e) => setExpr(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                commit();
              } else if (e.key === 'Escape') {
                onClose();
              }
            }}
            placeholder="(100 + 25) / (1 + 1/3)"
            className="w-full bg-transparent font-mono text-sm text-[#1C1B18] placeholder:text-[#A8A49B] focus:outline-none"
          />
          {expr && (
            <button
              type="button"
              onClick={() => setExpr((prev) => prev.slice(0, -1))}
              className="text-[#8C887E] hover:text-[#1C1B18]"
              title="Effacer un caractère"
            >
              <Delete className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
        <div className="mt-1.5 flex items-center justify-between min-h-[24px]">
          <span className="font-mono text-base font-semibold text-[#3B5BDB]">
            {liveVal !== null ? `= ${formatNumber(liveVal)}` : ''}
          </span>
          {liveVal !== null && (
            <button
              type="button"
              onClick={copyResult}
              className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] text-[#66635B] hover:bg-[#ECEAE3]"
              title="Copier le résultat"
            >
              {copied ? <Check className="h-3 w-3 text-[#2B8A3E]" /> : <Copy className="h-3 w-3" />}
              {copied ? 'Copié' : 'Copier'}
            </button>
          )}
        </div>
      </div>

      {/* Keypad */}
      <div className="grid grid-cols-4 gap-1.5">
        {KEYS.flat().map((k) => {
          const isEquals = k === '=';
          const isClear = k === 'C';
          const isOp = ['÷', '×', '−', '+', '%', '(', ')'].includes(k);
          return (
            <button
              key={k}
              type="button"
              onClick={() => handleKey(k)}
              className={`h-9 rounded-lg font-mono text-sm font-medium transition-all active:scale-95 ${
                isEquals
                  ? 'bg-[#3B5BDB] text-white hover:bg-[#364FC7]'
                  : isClear
                  ? 'bg-[#FFF5F5] text-[#C92A2A] hover:bg-[#FFE3E3]'
                  : isOp
                  ? 'bg-[#F3F2EE] text-[#3B5BDB] hover:bg-[#E8E6DF]'
                  : 'bg-[#FAF9F6] text-[#1C1B18] border border-[#ECEAE3] hover:bg-[#F1F0EC]'
              }`}
            >
              {k}
            </button>
          );
        })}
      </div>

      {/* Mini history */}
      {history.length > 0 && (
        <div className="mt-3 pt-2.5 border-t border-[#ECEAE3] space-y-1">
          {history.map((item, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setExpr(item.expr)}
              className="flex w-full items-center justify-between rounded-md px-1.5 py-0.5 text-xs text-[#66635B] hover:bg-[#F3F2EE] font-mono"
            >
              <span className="truncate max-w-[140px]">{item.expr}</span>
              <span className="font-semibold text-[#1C1B18]">= {item.res}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
