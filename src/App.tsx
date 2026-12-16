import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Download,
  FileText,
  Printer,
  RotateCcw,
} from 'lucide-react';
import HeroAndNavigation from './sections/hero-and-navigation/App.jsx';
import './sections/hero-and-navigation/style.css';
import oceansLogo from './assets/oceans-logo.svg';
import {
  CASE_TRACKER_URL,
  CHAPTERS,
  type ChapterId,
  DEPO_CHECKLIST_ITEMS,
  PPMC_PORTAL_URL,
  QME_CHECKLIST_ITEMS,
  SIBTF_CHECKLIST_ITEMS,
  WEEK1_CHECKLIST,
  WEEK2_CHECKLIST,
} from './data/manualData';
import {
  ChapterClientPractice,
  ChapterManagementEscalation,
  ChapterOverview,
} from './components/ManualChaptersFoundation';
import {
  ChapterCommunicationTemplates,
  ChapterLogisticsSchedule,
  ChapterOnboarding,
  ChapterSystemsSecurity,
} from './components/ManualChaptersOperations';
import {
  ChapterExecutionHighlighting,
  ChapterSibtfSop,
} from './components/ManualChaptersClinical';
import {
  ChapterDepositionSop,
  ChapterQmeAmeSop,
  ChapterSupplementalSop,
} from './components/ManualChaptersAdvancedSops';
import { ReferenceModeWorkbench } from './components/ReferenceModeWorkbench';
import { GlossaryModal } from './components/GlossaryModal';
import { GLOSSARY_MAP, GLOSSARY_TERMS } from './data/glossaryData';
import { downloadCompleteManualDoc } from './utils/exportManual';

const STORAGE_KEY = 'oceans_bos_diver_manual_checklist_v1';

const CHAPTER_GROUPS: Array<'Foundation' | 'Operations & Logistics' | 'Clinical SOPs & Labs'> = [
  'Foundation',
  'Operations & Logistics',
  'Clinical SOPs & Labs',
];

const CHAPTER_DOWNLOADS: Record<ChapterId, { pdf: string; docx: string }> = {
  overview: {
    pdf: '/downloads/oceans-bos-01-introduction.pdf',
    docx: '/downloads/oceans-bos-01-introduction.docx',
  },
  'client-practice': {
    pdf: '/downloads/oceans-bos-02-client-and-stakeholders.pdf',
    docx: '/downloads/oceans-bos-02-client-and-stakeholders.docx',
  },
  'management-escalation': {
    pdf: '/downloads/oceans-bos-03-management.pdf',
    docx: '/downloads/oceans-bos-03-management.docx',
  },
  'communication-templates': {
    pdf: '/downloads/oceans-bos-04-communication.pdf',
    docx: '/downloads/oceans-bos-04-communication.docx',
  },
  'logistics-schedule': {
    pdf: '/downloads/oceans-bos-05-schedule.pdf',
    docx: '/downloads/oceans-bos-05-schedule.docx',
  },
  'systems-security': {
    pdf: '/downloads/oceans-bos-06-systems.pdf',
    docx: '/downloads/oceans-bos-06-systems.docx',
  },
  'onboarding-first-two-weeks': {
    pdf: '/downloads/oceans-bos-07-onboarding.pdf',
    docx: '/downloads/oceans-bos-07-onboarding.docx',
  },
  'sibtf-sop': {
    pdf: '/downloads/oceans-bos-08-sibtf.pdf',
    docx: '/downloads/oceans-bos-08-sibtf.docx',
  },
  'qme-ame-sop': {
    pdf: '/downloads/oceans-bos-09-qme-ame.pdf',
    docx: '/downloads/oceans-bos-09-qme-ame.docx',
  },
  'supplemental-sop': {
    pdf: '/downloads/oceans-bos-10-supplementals.pdf',
    docx: '/downloads/oceans-bos-10-supplementals.docx',
  },
  'deposition-sop': {
    pdf: '/downloads/oceans-bos-11-depositions.pdf',
    docx: '/downloads/oceans-bos-11-depositions.docx',
  },
  'execution-highlighting': {
    pdf: '/downloads/oceans-bos-12-clinical-lab-and-tracker.pdf',
    docx: '/downloads/oceans-bos-12-clinical-lab-and-tracker.docx',
  },
};

export default function App() {
  const [viewMode, setViewMode] = useState<'manual' | 'reference'>('manual');
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [activeChapter, setActiveChapter] = useState<ChapterId>('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [printScope, setPrintScope] = useState<'chapter' | 'full'>('chapter');
  const [downloadMenuOpen, setDownloadMenuOpen] = useState(false);
  const [completedIds, setCompletedIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const workspaceRef = useRef<HTMLDivElement | null>(null);
  const downloadMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage quota errors in restricted iframe environments
    }
  }, [completedIds]);

  useEffect(() => {
    const handleAfterPrint = () => {
      setPrintScope('chapter');
    };
    window.addEventListener('afterprint', handleAfterPrint);
    return () => window.removeEventListener('afterprint', handleAfterPrint);
  }, []);

  // G1: Automatically enhance standalone medical-legal abbreviations with hover tooltips inside chapter prose
  useEffect(() => {
    const root = workspaceRef.current;
    if (!root) return;

    const escaped = GLOSSARY_TERMS.map((t) =>
      t.abbr.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    ).sort((a, b) => b.length - a.length);
    const regex = new RegExp(`(?<![A-Za-z0-9&])(${escaped.join('|')})(?![A-Za-z0-9&])`, 'g');
    const skipTags = new Set(['SCRIPT', 'STYLE', 'CODE', 'PRE', 'A', 'BUTTON', 'INPUT', 'TEXTAREA', 'H1', 'H2', 'H3', 'H4']);

    const enhance = () => {
      const articles = root.querySelectorAll('article');
      articles.forEach((article) => {
        const walker = document.createTreeWalker(article, NodeFilter.SHOW_TEXT);
        const textNodes: Text[] = [];
        let node: Node | null;
        while ((node = walker.nextNode())) {
          const parent = node.parentElement;
          if (!parent || parent.closest('.glossary-abbr') || skipTags.has(parent.tagName)) continue;
          if (parent.closest('button, a, pre, code')) continue;
          if (node.nodeValue && regex.test(node.nodeValue)) {
            textNodes.push(node as Text);
          }
          regex.lastIndex = 0;
        }

        textNodes.forEach((textNode) => {
          const text = textNode.nodeValue ?? '';
          regex.lastIndex = 0;
          const frag = document.createDocumentFragment();
          let lastIdx = 0;
          let match: RegExpExecArray | null;
          while ((match = regex.exec(text)) !== null) {
            const abbr = match[1];
            const meaning = GLOSSARY_MAP[abbr];
            if (!meaning) continue;
            if (match.index > lastIdx) {
              frag.appendChild(document.createTextNode(text.slice(lastIdx, match.index)));
            }
            const span = document.createElement('span');
            span.className = 'glossary-abbr';
            span.setAttribute('data-tooltip', meaning);
            span.textContent = abbr;
            frag.appendChild(span);
            lastIdx = match.index + abbr.length;
          }
          if (lastIdx > 0) {
            if (lastIdx < text.length) {
              frag.appendChild(document.createTextNode(text.slice(lastIdx)));
            }
            textNode.parentNode?.replaceChild(frag, textNode);
          }
        });
      });
    };

    const timer = window.setTimeout(enhance, 60);
    return () => window.clearTimeout(timer);
  }, [activeChapter, viewMode]);

  useEffect(() => {
    if (!downloadMenuOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        downloadMenuRef.current &&
        !downloadMenuRef.current.contains(event.target as Node)
      ) {
        setDownloadMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDownloadMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [downloadMenuOpen]);

  const handleNavigateChapter = (chapterId: ChapterId) => {
    setActiveChapter(chapterId);
    setMobileNavOpen(false);
    workspaceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleToggleCheck = (key: string) => {
    setCompletedIds((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleResetProgress = () => {
    setCompletedIds({});
  };

  const triggerCleanPrint = () => {
    const run = () => {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          window.print();
        });
      });
    };
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(run).catch(run);
    } else {
      window.setTimeout(run, 100);
    }
  };

  const handlePrintChapter = () => {
    setDownloadMenuOpen(false);
    setPrintScope('chapter');
    triggerCleanPrint();
  };

  const handlePrintFullManual = () => {
    setDownloadMenuOpen(false);
    setPrintScope('full');
    triggerCleanPrint();
  };

  const handleDownloadFullDoc = () => {
    setDownloadMenuOpen(false);
    downloadCompleteManualDoc();
  };

  const totalChecklistItems =
    WEEK1_CHECKLIST.length +
    WEEK2_CHECKLIST.length +
    SIBTF_CHECKLIST_ITEMS.length +
    QME_CHECKLIST_ITEMS.length +
    DEPO_CHECKLIST_ITEMS.length;
  const completedCount = Object.values(completedIds).filter(Boolean).length;

  const currentIdx = CHAPTERS.findIndex((c) => c.id === activeChapter);
  const prevChapter = currentIdx > 0 ? CHAPTERS[currentIdx - 1] : null;
  const nextChapter = currentIdx < CHAPTERS.length - 1 ? CHAPTERS[currentIdx + 1] : null;
  const currentMeta = CHAPTERS[currentIdx] ?? CHAPTERS[0];

  const renderChapterById = (chapterId: ChapterId) => {
    switch (chapterId) {
      case 'overview':
        return <ChapterOverview onNavigate={handleNavigateChapter} />;
      case 'client-practice':
        return <ChapterClientPractice onNavigate={handleNavigateChapter} />;
      case 'management-escalation':
        return <ChapterManagementEscalation onNavigate={handleNavigateChapter} />;
      case 'communication-templates':
        return <ChapterCommunicationTemplates />;
      case 'logistics-schedule':
        return <ChapterLogisticsSchedule />;
      case 'systems-security':
        return <ChapterSystemsSecurity />;
      case 'onboarding-first-two-weeks':
        return (
          <ChapterOnboarding
            completedIds={completedIds}
            onToggleCheck={handleToggleCheck}
          />
        );
      case 'sibtf-sop':
        return (
          <ChapterSibtfSop
            completedIds={completedIds}
            onToggleCheck={handleToggleCheck}
          />
        );
      case 'qme-ame-sop':
        return (
          <ChapterQmeAmeSop
            completedIds={completedIds}
            onToggleCheck={handleToggleCheck}
            onNavigate={handleNavigateChapter}
          />
        );
      case 'supplemental-sop':
        return <ChapterSupplementalSop onNavigate={handleNavigateChapter} />;
      case 'deposition-sop':
        return (
          <ChapterDepositionSop
            completedIds={completedIds}
            onToggleCheck={handleToggleCheck}
            onNavigate={handleNavigateChapter}
          />
        );
      case 'execution-highlighting':
        return <ChapterExecutionHighlighting />;
      default:
        return <ChapterOverview onNavigate={handleNavigateChapter} />;
    }
  };

  return (
    <div className="min-h-screen bg-transparent text-slate-900">
      {/* Captured 21st.dev Hero and Navigation Section (Scoped & Adapted for Oceans BOS Diver Manual) */}
      <div className="hero-and-navigation-root">
        <HeroAndNavigation onNavigateChapter={handleNavigateChapter} />
      </div>

      {/* Main Interactive Diver Manual Workspace */}
      <div
        id="manual-workspace"
        ref={workspaceRef}
        className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-8"
      >
        {/* Top Context Strip */}
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
            <span className="font-semibold text-[#03456D]">Oceans Dive Manual v5</span>
            <span aria-hidden="true">·</span>
            <span>BOS Track (AOS Excluded)</span>
            <span aria-hidden="true">·</span>
            <span>Client: Dr. Sameer Gupta, MD (Sniffles &amp; Itch)</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Full Manual / Reference Mode Toggle */}
            <div className="inline-flex items-center rounded-lg border border-slate-200 bg-[#F4F8FB] p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('manual')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  viewMode === 'manual'
                    ? 'bg-[#03456D] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Full Manual
              </button>
              <button
                type="button"
                onClick={() => setViewMode('reference')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  viewMode === 'reference'
                    ? 'bg-[#03456D] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Reference Mode
              </button>
            </div>

            {completedCount > 0 && (
              <button
                type="button"
                onClick={handleResetProgress}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Checklists
              </button>
            )}

            <button
              type="button"
              onClick={() => setGlossaryOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-[#03456D] hover:text-[#03456D] transition-colors whitespace-nowrap shrink-0"
            >
              <BookMarked className="h-3.5 w-3.5" />
              Glossary
            </button>

            <button
              type="button"
              onClick={handlePrintChapter}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-[#03456D] hover:text-[#03456D] transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="h-3.5 w-3.5" />
              Print Chapter
            </button>

            <div className="relative" ref={downloadMenuRef}>
              <button
                type="button"
                onClick={() => setDownloadMenuOpen((open) => !open)}
                aria-expanded={downloadMenuOpen}
                aria-haspopup="menu"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#03456D] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#023250] transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="h-3.5 w-3.5" />
                Download Complete Manual
                <ChevronDown className="h-3.5 w-3.5 opacity-85" />
              </button>

              {downloadMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 z-30 mt-2 w-72 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg"
                >
                  <a
                    role="menuitem"
                    href="/downloads/oceans-bos-full-manual.pdf"
                    download
                    onClick={() => setDownloadMenuOpen(false)}
                    className="flex w-full items-start gap-2.5 rounded-lg px-3 py-2.5 text-left hover:bg-[#EAF4F8] transition-colors"
                  >
                    <Download className="mt-0.5 h-4 w-4 shrink-0 text-[#03456D]" />
                    <span>
                      <span className="block text-xs font-semibold text-slate-900">
                        Complete Manual (.pdf)
                      </span>
                      <span className="block text-[11px] text-slate-500">
                        Full 12-chapter formatted PDF (58 pages).
                      </span>
                    </span>
                  </a>

                  <a
                    role="menuitem"
                    href="/downloads/oceans-bos-full-manual.docx"
                    download
                    onClick={() => setDownloadMenuOpen(false)}
                    className="flex w-full items-start gap-2.5 rounded-lg px-3 py-2.5 text-left hover:bg-[#EAF4F8] transition-colors"
                  >
                    <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#03456D]" />
                    <span>
                      <span className="block text-xs font-semibold text-slate-900">
                        Complete Manual (.docx)
                      </span>
                      <span className="block text-[11px] text-slate-500">
                        All 12 chapters, templates &amp; checklists as an editable Word file.
                      </span>
                    </span>
                  </a>

                  <div className="my-1 border-t border-slate-100" />

                  <a
                    role="menuitem"
                    href={CHAPTER_DOWNLOADS[activeChapter].pdf}
                    download
                    onClick={() => setDownloadMenuOpen(false)}
                    className="flex w-full items-start gap-2.5 rounded-lg px-3 py-2 text-left hover:bg-slate-50 transition-colors"
                  >
                    <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                    <span>
                      <span className="block text-xs font-medium text-slate-700">
                        Chapter {currentMeta.number} (.pdf)
                      </span>
                      <span className="block text-[11px] text-slate-500">
                        Formatted PDF for {currentMeta.shortTitle}.
                      </span>
                    </span>
                  </a>

                  <a
                    role="menuitem"
                    href={CHAPTER_DOWNLOADS[activeChapter].docx}
                    download
                    onClick={() => setDownloadMenuOpen(false)}
                    className="flex w-full items-start gap-2.5 rounded-lg px-3 py-2 text-left hover:bg-slate-50 transition-colors"
                  >
                    <FileText className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                    <span>
                      <span className="block text-xs font-medium text-slate-700">
                        Chapter {currentMeta.number} (.docx)
                      </span>
                      <span className="block text-[11px] text-slate-500">
                        Editable Word file for {currentMeta.shortTitle}.
                      </span>
                    </span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Chapter Drawer Selector */}
        <div className="no-print mb-6 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileNavOpen((v) => !v)}
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-left text-sm font-semibold text-slate-900"
          >
            <span className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#03456D]" />
              <span>
                {currentMeta.number}. {currentMeta.title}
              </span>
            </span>
            {mobileNavOpen ? (
              <ChevronUp className="h-4 w-4 text-slate-500" />
            ) : (
              <ChevronDown className="h-4 w-4 text-slate-500" />
            )}
          </button>

          {mobileNavOpen && (
            <nav
              aria-label="Mobile manual chapters"
              className="mt-2 rounded-xl border border-slate-200 bg-white p-3 space-y-4"
            >
              {CHAPTER_GROUPS.map((group) => (
                <div key={group}>
                  <p className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                    {group}
                  </p>
                  <div className="space-y-1">
                    {CHAPTERS.filter((c) => c.group === group).map((c) => (
                      <button
                        type="button"
                        key={c.id}
                        onClick={() => handleNavigateChapter(c.id)}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                          activeChapter === c.id
                            ? 'bg-[#EAF4F8] font-semibold text-[#03456D]'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span>
                          <span className="font-mono text-xs mr-2 opacity-70 tabular-nums">
                            {c.number}
                          </span>
                          {c.shortTitle}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </nav>
          )}
        </div>

        {/* Desktop 2-Column Manual Shell or Active Report Reference Mode */}
        {viewMode === 'reference' ? (
          <ReferenceModeWorkbench
            completedIds={completedIds}
            onToggleCheck={handleToggleCheck}
            onExitReference={() => setViewMode('manual')}
          />
        ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Persistent Sidebar Navigation */}
          <aside className="no-print hidden lg:block lg:col-span-3 sticky top-6">
            <nav
              aria-label="Diver Manual Chapters"
              className="rounded-xl border border-slate-200 bg-white p-4 space-y-6"
            >
              {CHAPTER_GROUPS.map((group) => (
                <div key={group}>
                  <p className="px-2.5 pb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                    {group}
                  </p>
                  <div className="space-y-1">
                    {CHAPTERS.filter((c) => c.group === group).map((c) => {
                      const isActive = activeChapter === c.id;
                      return (
                        <button
                          type="button"
                          key={c.id}
                          onClick={() => setActiveChapter(c.id)}
                          className={`group flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
                            isActive
                              ? 'bg-[#EAF4F8] font-semibold text-[#03456D]'
                              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
                          }`}
                        >
                          <span className="mt-0.5 font-mono text-xs opacity-70 tabular-nums">
                            {c.number}
                          </span>
                          <span className="leading-snug">{c.shortTitle}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              <div className="border-t border-slate-100 pt-4 px-2.5 space-y-2.5">
                <div>
                  <p className="text-xs font-medium text-slate-600">Zero-PHI Training Standard</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    All records, ADJ numbers, and tracker rows in this manual are strictly de-identified.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleDownloadFullDoc}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-[#03456D] hover:border-[#03456D] hover:bg-[#EAF4F8] transition-colors whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download Full Manual (.doc)
                </button>
              </div>
            </nav>
          </aside>

          {/* Main Chapter Reader (switches cleanly to all 12 chapters during full-manual print) */}
          <main className={printScope === 'full' ? 'lg:col-span-12 min-w-0' : 'lg:col-span-9 min-w-0'}>
            {printScope === 'full' ? (
              <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10 space-y-12">
                <div className="border-b border-slate-200 pb-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#03456D]">
                    Oceans Dive Manual v5 · Complete 12-Chapter Edition
                  </p>
                  <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">
                    Oceans BOS Diver Manual — Dr. Sameer Gupta, MD (Sniffles &amp; Itch)
                  </h1>
                  <p className="mt-2 text-sm text-slate-600">
                    Business Operations Specialist (BOS) Track · Zero-PHI De-Identified Operational Reference
                  </p>
                  <div className="no-print mt-4">
                    <button
                      type="button"
                      onClick={() => setPrintScope('chapter')}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      Return to Single-Chapter View
                    </button>
                  </div>
                </div>

                {CHAPTERS.map((chapter, idx) => (
                  <section
                    key={chapter.id}
                    className={idx > 0 ? 'print-chapter-break pt-4' : undefined}
                  >
                    {renderChapterById(chapter.id)}
                  </section>
                ))}
              </article>
            ) : (
              <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10">
                {renderChapterById(activeChapter)}

                {/* Previous / Next Chapter Pagination */}
                <div className="no-print mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
                  {prevChapter ? (
                    <button
                      type="button"
                      onClick={() => handleNavigateChapter(prevChapter.id)}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-left text-xs font-medium text-slate-700 hover:border-[#03456D] hover:text-[#03456D] transition-colors"
                    >
                      <ArrowLeft className="h-4 w-4 shrink-0" />
                      <span>
                        <span className="block text-[11px] text-slate-400">Previous Chapter</span>
                        <span className="font-semibold">
                          {prevChapter.number}. {prevChapter.shortTitle}
                        </span>
                      </span>
                    </button>
                  ) : (
                    <div />
                  )}

                  {nextChapter ? (
                    <button
                      type="button"
                      onClick={() => handleNavigateChapter(nextChapter.id)}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#03456D] px-4 py-2.5 text-right text-xs font-medium text-white hover:bg-[#023250] transition-colors"
                    >
                      <span>
                        <span className="block text-[11px] text-[#CFE8F0]">Next Chapter</span>
                        <span className="font-semibold">
                          {nextChapter.number}. {nextChapter.shortTitle}
                        </span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleNavigateChapter('overview')}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-medium text-slate-700 hover:border-[#03456D] hover:text-[#03456D] transition-colors"
                    >
                      Back to Chapter 01
                    </button>
                  )}
                </div>
              </article>
            )}
          </main>
        </div>
        )}
      </div>

      {/* Quiet Editorial Footer */}
      <footer className="no-print mt-12 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-6 px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="oceans-liquid-glass">
              <img src={oceansLogo} alt="Oceans" className="h-6 w-auto" />
            </span>
            <span className="text-xs text-slate-500">
              BOS Diver Manual · Dr. Sameer Gupta, MD (Sniffles &amp; Itch)
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600">
            <a href={CASE_TRACKER_URL} target="_blank" rel="noreferrer" className="hover:text-[#03456D]">
              Case Tracker
            </a>
            <a href={PPMC_PORTAL_URL} target="_blank" rel="noreferrer" className="hover:text-[#03456D]">
              PPMC Portal
            </a>
            <a href="https://www.oceanstalent.com/" target="_blank" rel="noreferrer" className="hover:text-[#03456D]">
              Oceans Talent
            </a>
            <a href="https://snifflesanditch.com/" target="_blank" rel="noreferrer" className="hover:text-[#03456D]">
              Sniffles &amp; Itch
            </a>
            <a href="https://eams.dwc.ca.gov/WebEnhancement/RequesterInformationCaptureScreen.jsp" target="_blank" rel="noreferrer" className="hover:text-[#03456D]">
              CA EAMS Search
            </a>
            <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noreferrer" className="hover:text-[#03456D]">
              PubMed
            </a>
          </div>
        </div>
      </footer>
      <GlossaryModal open={glossaryOpen} onClose={() => setGlossaryOpen(false)} />
    </div>
  );
}
