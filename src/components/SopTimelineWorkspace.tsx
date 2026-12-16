import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Square,
  XCircle,
} from 'lucide-react';

export interface SopQaItem {
  id: string;
  label: string;
}

export interface SopTimelineNode {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  doText?: string;
  neverText?: string;
  qaItems?: SopQaItem[];
  renderContent: () => React.ReactNode;
}

interface SopTimelineWorkspaceProps {
  nodes: SopTimelineNode[];
  defaultNodeId?: string;
  completedIds?: Record<string, boolean>;
  onToggleCheck?: (key: string) => void;
  headerRight?: React.ReactNode;
}

/** V2: Animated SVG Progress Ring + Checkmark Draw */
function QaProgressRing({ done, total }: { done: number; total: number }) {
  const radius = 7;
  const circumference = 2 * Math.PI * radius;
  const ratio = total > 0 ? done / total : 0;
  const dashOffset = circumference * (1 - ratio);
  const complete = total > 0 && done === total;

  return (
    <svg width="18" height="18" viewBox="0 0 18 18" className="shrink-0" aria-hidden="true">
      <circle
        cx="9"
        cy="9"
        r={radius}
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.2"
        strokeWidth="2"
      />
      <motion.circle
        cx="9"
        cy="9"
        r={radius}
        fill="none"
        stroke={complete ? '#035D44' : 'currentColor'}
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray={circumference}
        initial={false}
        animate={{ strokeDashoffset: dashOffset }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        transform="rotate(-90 9 9)"
      />
      {complete && (
        <motion.path
          d="M6.2 9.2 L8.1 11.1 L12 7.2"
          fill="none"
          stroke="#035D44"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        />
      )}
    </svg>
  );
}

export function SopTimelineWorkspace({
  nodes,
  defaultNodeId,
  completedIds = {},
  onToggleCheck,
  headerRight,
}: SopTimelineWorkspaceProps) {
  const [activeId, setActiveId] = useState<string>(defaultNodeId ?? nodes[0]?.id ?? '');
  const [qaOpen, setQaOpen] = useState<boolean>(false);

  const activeIndex = Math.max(
    0,
    nodes.findIndex((n) => n.id === activeId)
  );
  const activeNode = nodes[activeIndex] ?? nodes[0];
  if (!activeNode) return null;

  const activeQa = activeNode.qaItems ?? [];
  const activeDone = activeQa.filter((item) => completedIds[item.id]).length;
  const allActiveDone = activeQa.length > 0 && activeDone === activeQa.length;
  const progressPercent = nodes.length > 1 ? ((activeIndex + 1) / nodes.length) * 100 : 100;

  return (
    <div className="space-y-5">
      {/* Full-Width Horizontal Oceans Stepper Bar + V1 Animated Workflow Connector */}
      <div className="no-print overflow-hidden rounded-xl border border-slate-200 bg-[#F4F8FB]">
        {/* V1: Animated Workflow Progress Path */}
        <div className="relative h-1 w-full bg-slate-200/70">
          <motion.div
            className="h-full bg-[#03456D]"
            initial={false}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 p-2">
          <nav aria-label="SOP stages" className="flex flex-wrap items-center gap-1.5">
            {nodes.map((node, idx) => {
              const isActive = node.id === activeNode.id;
              const qa = node.qaItems ?? [];
              const done = qa.filter((item) => completedIds[item.id]).length;
              const allDone = qa.length > 0 && done === qa.length;

              return (
                <React.Fragment key={node.id}>
                  <button
                    type="button"
                    onClick={() => setActiveId(node.id)}
                    className={`relative inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'text-[#03456D]'
                        : 'text-slate-600 hover:bg-white/60 hover:text-slate-900'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="sop-active-pill"
                        className="absolute inset-0 rounded-lg bg-white shadow-xs ring-1 ring-slate-200"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2">
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          isActive ? 'text-[#03456D]' : 'text-slate-400'
                        }`}
                      >
                        {node.eyebrow}
                      </span>
                      <span>{node.title}</span>
                      {qa.length > 0 && (
                        <span
                          className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] tabular-nums ${
                            allDone
                              ? 'bg-emerald-50 text-[#035D44]'
                              : isActive
                                ? 'bg-[#F4F8FB] text-[#03456D]'
                                : 'bg-slate-200/70 text-slate-600'
                          }`}
                        >
                          {done}/{qa.length}
                        </span>
                      )}
                    </span>
                  </button>
                  {idx < nodes.length - 1 && (
                    <svg
                      width="14"
                      height="10"
                      viewBox="0 0 14 10"
                      className="hidden sm:block shrink-0 text-slate-300"
                      aria-hidden="true"
                    >
                      <path
                        d="M1 5 H11 M8.5 2 L12 5 L8.5 8"
                        fill="none"
                        stroke={idx < activeIndex ? '#03456D' : 'currentColor'}
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </React.Fragment>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {headerRight}
            {activeQa.length > 0 && onToggleCheck && (
              <button
                type="button"
                onClick={() => setQaOpen((prev) => !prev)}
                className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 font-mono text-xs font-semibold tabular-nums transition-colors ${
                  allActiveDone
                    ? 'border-[#035D44] bg-emerald-50 text-[#035D44]'
                    : qaOpen
                      ? 'border-[#03456D] bg-[#03456D] text-white'
                      : 'border-slate-300 bg-white text-[#035D44] hover:border-[#035D44]'
                }`}
              >
                <QaProgressRing done={activeDone} total={activeQa.length} />
                <span>
                  Stage QA ({activeDone}/{activeQa.length})
                </span>
                {qaOpen ? (
                  <ChevronUp className="h-3.5 w-3.5" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" />
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* V4: Smooth Animated Collapsible Full-Width Stage QA Drawer */}
      <AnimatePresence initial={false}>
        {qaOpen && activeQa.length > 0 && onToggleCheck && (
          <motion.div
            key="qa-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="no-print overflow-hidden"
          >
            <div className="rounded-xl border border-slate-200 bg-[#F4F8FB] p-5">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200/80">
                <div className="flex items-center gap-2">
                  <QaProgressRing done={activeDone} total={activeQa.length} />
                  <p className="font-mono text-xs font-semibold uppercase tracking-wide text-[#03456D]">
                    {activeNode.eyebrow} · {activeNode.title} — QA Checklist
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold text-[#035D44] tabular-nums">
                  {activeDone} of {activeQa.length} verified
                </span>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {activeQa.map((item) => {
                  const checked = Boolean(completedIds[item.id]);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onToggleCheck(item.id)}
                      className="flex w-full items-start gap-2.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-left transition-colors hover:border-[#03456D]/40"
                    >
                      {checked ? (
                        <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#035D44]" />
                      ) : (
                        <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                      )}
                      <span
                        className={`text-xs leading-relaxed ${
                          checked ? 'text-slate-400 line-through' : 'text-slate-700'
                        }`}
                      >
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* V4: Smooth Stage Content Transition (Screen Only) */}
      <div className="no-print">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeNode.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="space-y-5"
        >
          {activeNode.renderContent()}

          {/* Optional DO / NEVER Guardrail Strip */}
          {(activeNode.doText || activeNode.neverText) && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {activeNode.doText && (
                <div className="rounded-xl border border-slate-200 bg-[#F4F8FB] p-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#035D44]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>DO</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                    {activeNode.doText}
                  </p>
                </div>
              )}
              {activeNode.neverText && (
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-rose-700">
                    <XCircle className="h-4 w-4 shrink-0" />
                    <span>NEVER</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                    {activeNode.neverText}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Compact Previous / Next Stage Footer Bar */}
          {nodes.length > 1 && (
            <div className="no-print flex items-center justify-between gap-3 border-t border-slate-200 pt-4">
              <button
                type="button"
                disabled={activeIndex === 0}
                onClick={() => setActiveId(nodes[activeIndex - 1].id)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#03456D] hover:text-[#03456D] disabled:opacity-40 disabled:pointer-events-none"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>
                  {activeIndex > 0 ? nodes[activeIndex - 1].title : 'Previous Stage'}
                </span>
              </button>
              <span className="font-mono text-xs text-slate-400 tabular-nums">
                Stage {activeIndex + 1} of {nodes.length}
              </span>
              <button
                type="button"
                disabled={activeIndex === nodes.length - 1}
                onClick={() => setActiveId(nodes[activeIndex + 1].id)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#03456D] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#023352] disabled:opacity-40 disabled:pointer-events-none"
              >
                <span>
                  {activeIndex < nodes.length - 1 ? nodes[activeIndex + 1].title : 'Final Stage'}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
      </div>

      {/* Print-Only Sequential View: Renders ALL stages, guardrails, and QA checklists cleanly */}
      <div className="hidden print:block space-y-6">
        {nodes.map((node) => {
          const qa = node.qaItems ?? [];
          return (
            <section key={node.id} className="space-y-4 border-t border-slate-200 pt-4 first:border-t-0 first:pt-0">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wide text-[#03456D]">
                  {node.eyebrow}
                </p>
                <h3 className="mt-0.5 text-lg font-semibold text-slate-950">{node.title}</h3>
              </div>

              {node.renderContent()}

              {(node.doText || node.neverText) && (
                <div className="grid grid-cols-2 gap-3 print-avoid-break">
                  {node.doText && (
                    <div className="rounded-lg border border-slate-200 bg-[#F4F8FB] p-3">
                      <p className="text-xs font-bold text-[#035D44]">DO</p>
                      <p className="mt-1 text-xs text-slate-700">{node.doText}</p>
                    </div>
                  )}
                  {node.neverText && (
                    <div className="rounded-lg border border-slate-200 bg-white p-3">
                      <p className="text-xs font-bold text-rose-700">NEVER</p>
                      <p className="mt-1 text-xs text-slate-700">{node.neverText}</p>
                    </div>
                  )}
                </div>
              )}

              {qa.length > 0 && (
                <div className="rounded-lg border border-slate-200 bg-[#F4F8FB] p-3 print-avoid-break">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wide text-[#03456D]">
                    {node.eyebrow} · QA Checklist
                  </p>
                  <ul className="mt-2 grid grid-cols-2 gap-1.5 text-xs text-slate-700">
                    {qa.map((item) => (
                      <li key={item.id}>
                        {completedIds[item.id] ? '☑ ' : '☐ '}
                        {item.label}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
