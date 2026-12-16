import React, { useState } from 'react';
import { BookMarked, Search, X } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/glossaryData';

export function GlossarySearchPanel() {
  const [query, setQuery] = useState('');

  const filtered = GLOSSARY_TERMS.filter((t) =>
    `${t.abbr} ${t.meaning}`.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search abbreviations or meanings (e.g., EAMS, WPI, Attorney)..."
          className="w-full rounded-lg border border-slate-200 bg-[#F4F8FB] py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#03456D] focus:bg-white focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <div
            key={item.abbr}
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5"
          >
            <p className="font-mono text-xs font-bold text-[#03456D]">{item.abbr}</p>
            <p className="mt-0.5 text-xs text-slate-600 leading-snug">{item.meaning}</p>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="col-span-full py-4 text-center text-xs text-slate-400">
            No matching abbreviations found.
          </p>
        )}
      </div>
    </div>
  );
}

interface GlossaryModalProps {
  open: boolean;
  onClose: () => void;
}

export function GlossaryModal({ open, onClose }: GlossaryModalProps) {
  if (!open) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4 mb-4">
          <div className="flex items-center gap-2">
            <BookMarked className="h-5 w-5 text-[#03456D]" />
            <div>
              <h3 className="text-base font-semibold text-slate-950">
                Medical-Legal Glossary
              </h3>
              <p className="text-xs text-slate-500">
                Tip: Hover over any dotted-underlined abbreviation inside chapters to see its meaning.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close glossary"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <GlossarySearchPanel />
      </div>
    </div>
  );
}
