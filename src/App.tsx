import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Printer,
  RotateCcw,
} from 'lucide-react';
import HeroAndNavigation from './sections/hero-and-navigation/App.jsx';
import './sections/hero-and-navigation/style.css';
import oceansLogo from './assets/oceans-logo.svg';
import {
  CHAPTERS,
  type ChapterId,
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
  ChapterExecutionDatabase,
  ChapterHighlightingLab,
  ChapterSibtfSop,
} from './components/ManualChaptersClinical';

const STORAGE_KEY = 'oceans_bos_diver_manual_checklist_v1';

const CHAPTER_GROUPS: Array<'Foundation' | 'Operations & Logistics' | 'Clinical SOPs & Labs'> = [
  'Foundation',
  'Operations & Logistics',
  'Clinical SOPs & Labs',
];

export default function App() {
  const [activeChapter, setActiveChapter] = useState<ChapterId>('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [completedIds, setCompletedIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const workspaceRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage quota errors in restricted iframe environments
    }
  }, [completedIds]);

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

  const totalChecklistItems =
    WEEK1_CHECKLIST.length + WEEK2_CHECKLIST.length + SIBTF_CHECKLIST_ITEMS.length;
  const completedCount = Object.values(completedIds).filter(Boolean).length;

  const currentIdx = CHAPTERS.findIndex((c) => c.id === activeChapter);
  const prevChapter = currentIdx > 0 ? CHAPTERS[currentIdx - 1] : null;
  const nextChapter = currentIdx < CHAPTERS.length - 1 ? CHAPTERS[currentIdx + 1] : null;
  const currentMeta = CHAPTERS[currentIdx] ?? CHAPTERS[0];

  const renderChapter = () => {
    switch (activeChapter) {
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
      case 'highlighting-lab':
        return <ChapterHighlightingLab />;
      case 'execution-database':
        return <ChapterExecutionDatabase />;
      default:
        return <ChapterOverview onNavigate={handleNavigateChapter} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F7FAFC] text-slate-900">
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
            <span aria-hidden="true">·</span>
            <span className="font-medium text-slate-800 tabular-nums">
              Checklist Progress: {completedCount}/{totalChecklistItems}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {completedCount > 0 && (
              <button
                type="button"
                onClick={handleResetProgress}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Checklists
              </button>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#03456D] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#023250] transition-colors whitespace-nowrap"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Export PDF
            </button>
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
                          <span className="font-mono text-xs mr-2 opacity-70 tabular-nums">{c.number}</span>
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

        {/* Desktop 2-Column Manual Shell */}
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

              <div className="border-t border-slate-100 pt-4 px-2.5">
                <p className="text-xs font-medium text-slate-500">Zero-PHI Training Standard</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  All records, ADJ numbers, and tracker rows in this manual are strictly de-identified.
                </p>
              </div>
            </nav>
          </aside>

          {/* Main Chapter Reader */}
          <main className="lg:col-span-9 min-w-0">
            <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10">
              {renderChapter()}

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
          </main>
        </div>
      </div>

      {/* Quiet Editorial Footer */}
      <footer className="no-print mt-12 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-6 px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <img src={oceansLogo} alt="Oceans" className="h-6 w-auto" />
            <span className="text-xs text-slate-500">
              BOS Diver Manual · Dr. Sameer Gupta, MD (Sniffles &amp; Itch)
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600">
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
    </div>
  );
}
