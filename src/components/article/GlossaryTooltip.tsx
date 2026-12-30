import { useState, type ReactNode } from 'react';
import { GLOSSARY } from '../../data/glossary';
import type { GlossaryEntry } from '../../data/types';

interface GlossaryTextProps {
  text: string;
}

const sortedGlossary = [...GLOSSARY].sort((a, b) => b.term.length - a.term.length);
const glossaryMap = new Map<string, GlossaryEntry>(
  sortedGlossary.map((entry) => [entry.term.toLowerCase(), entry]),
);

const termRegex = new RegExp(
  `(${sortedGlossary
    .map((e) => e.term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('|')})`,
  'gi',
);

function GlossaryInlineTerm({ label, entry }: { label: string; entry: GlossaryEntry }) {
  const [open, setOpen] = useState(false);

  return (
    <span
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="font-medium text-ink border-b border-dotted border-gold hover:text-cinnabar hover:border-cinnabar transition-colors cursor-help"
        aria-label={`Giải thích thuật ngữ ${entry.term}`}
      >
        {label}
      </button>

      {open && (
        <span
          role="tooltip"
          className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 z-50 w-64 sm:w-72 p-3.5 rounded-lg bg-card border border-gold shadow-lg text-left pointer-events-none"
        >
          <span className="flex items-center justify-between gap-2 mb-1">
            <span className="font-serif font-semibold text-base text-cinnabar">
              {entry.term}
            </span>
            <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-warm text-ink-muted border border-gold-line">
              {entry.origin}
            </span>
          </span>
          <span className="block text-xs leading-relaxed text-ink/90 font-sans">
            {entry.shortDef}
          </span>
        </span>
      )}
    </span>
  );
}

export function GlossaryText({ text }: GlossaryTextProps) {
  const parts = text.split(termRegex);
  const nodes: ReactNode[] = parts.map((part, idx) => {
    const entry = glossaryMap.get(part.toLowerCase());
    if (entry) {
      return <GlossaryInlineTerm key={`${idx}-${part}`} label={part} entry={entry} />;
    }
    return <span key={idx}>{part}</span>;
  });

  return <>{nodes}</>;
}
