import React, { useState, useEffect, useRef } from 'react';
import menus from './menu.json';
import oceansLogo from '../../assets/oceans-logo.svg';
import { SEARCH_INDEX } from '../../data/manualData';

const clockInCommand = `Hi Dr. Sameer,\n\nLogging in.\n\nToday, I will be working on:\n- Pending supplemental reports.\n- Pending QME preliminary reports.\n- Outstanding AME reports.`;

function CTA({ demo = false, small = false, label, onClick }) {
  return (
    <button
      type="button"
      className={`cta ${demo ? 'demo' : ''} ${small ? 'small' : ''}`}
      onClick={onClick}
    >
      {label}
      {!small && (
        <span className="arrow" aria-hidden="true">
          <i>→</i>
          <i>→</i>
        </span>
      )}
    </button>
  );
}

export default function HeroAndNavigation({ onNavigateChapter }) {
  const [active, setActive] = useState(null);
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState('All');
  const [cli, setCli] = useState(false);
  const [copied, setCopied] = useState(false);
  const [brand, setBrand] = useState(false);
  const [mobile, setMobile] = useState(false);
  const timer = useRef(null);
  const input = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSearch(false);
        setActive(null);
        setBrand(false);
        setMobile(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearch((s) => !s);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (search) input.current?.focus();
  }, [search]);

  const open = (key) => {
    clearTimeout(timer.current);
    setActive(key);
    setBrand(false);
  };

  const leave = () => {
    timer.current = setTimeout(() => setActive(null), 130);
  };

  const copyClockIn = async () => {
    try {
      await navigator.clipboard.writeText(clockInCommand);
    } catch {
      // Clipboard fallback ignored if blocked by iframe policy
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const jumpToChapter = (chapterId) => {
    setActive(null);
    setMobile(false);
    setSearch(false);
    if (onNavigateChapter) {
      onNavigateChapter(chapterId);
    }
  };

  const panel = menus.find((m) => m.key === active);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredResults = SEARCH_INDEX.filter((item) => {
    const matchesTab = tab === 'All' || item.category === tab;
    if (!matchesTab) return false;
    if (!normalizedQuery) return true;
    return (
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.excerpt.toLowerCase().includes(normalizedQuery) ||
      item.keywords.toLowerCase().includes(normalizedQuery)
    );
  });

  const tabCounts = {
    All: SEARCH_INDEX.filter((item) =>
      !normalizedQuery ||
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.excerpt.toLowerCase().includes(normalizedQuery) ||
      item.keywords.toLowerCase().includes(normalizedQuery)
    ).length,
    SOPs: SEARCH_INDEX.filter((item) =>
      item.category === 'SOPs' &&
      (!normalizedQuery ||
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.excerpt.toLowerCase().includes(normalizedQuery) ||
        item.keywords.toLowerCase().includes(normalizedQuery))
    ).length,
    Templates: SEARCH_INDEX.filter((item) =>
      item.category === 'Templates' &&
      (!normalizedQuery ||
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.excerpt.toLowerCase().includes(normalizedQuery) ||
        item.keywords.toLowerCase().includes(normalizedQuery))
    ).length,
    Systems: SEARCH_INDEX.filter((item) =>
      item.category === 'Systems' &&
      (!normalizedQuery ||
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.excerpt.toLowerCase().includes(normalizedQuery) ||
        item.keywords.toLowerCase().includes(normalizedQuery))
    ).length,
  };

  return (
    <section
      id="hero"
      aria-label="Oceans BOS Diver Manual Hero"
      onClick={() => {
        if (brand) setBrand(false);
      }}
    >
      <video
        className="hero-video"
        src="https://assets.21st.dev/42nd/studio/99e4bb6b8c22e93759e3ab563cc77e964d6cda7a652a6923bbc831aa33293621/assets/hero.mp4"
        poster="https://assets.21st.dev/42nd/studio/99e4bb6b8c22e93759e3ab563cc77e964d6cda7a652a6923bbc831aa33293621/assets/poster.avif"
        autoPlay
        muted
        loop
        playsInline
        aria-label="Animated emerald landscape hero backdrop"
      />
      <div className="hero-scrim" aria-hidden="true" />

      <header onMouseLeave={leave}>
        <nav onMouseEnter={() => clearTimeout(timer.current)}>
          <a
            className="brand"
            href="#manual-workspace"
            onClick={(e) => {
              e.preventDefault();
              jumpToChapter('overview');
            }}
            onContextMenu={(e) => {
              e.preventDefault();
              setBrand(!brand);
            }}
            title="Oceans BOS Diver Manual — Right-click for quick actions"
          >
            <img src={oceansLogo} alt="Oceans" />
          </a>

          <div className="navlinks">
            {menus.map((m) => (
              <button
                type="button"
                key={m.key}
                onMouseEnter={() => open(m.key)}
                onFocus={() => open(m.key)}
                onClick={() => setActive(active === m.key ? null : m.key)}
                aria-expanded={active === m.key}
                className={active === m.key ? 'active' : ''}
              >
                {m.label}
              </button>
            ))}
            <button
              type="button"
              onMouseEnter={() => setActive(null)}
              onClick={() => jumpToChapter('execution-highlighting')}
            >
              Highlighting Lab
            </button>
          </div>

          <div className="nav-actions">
            <button
              type="button"
              className="search-button"
              onClick={() => {
                setSearch(true);
                setActive(null);
              }}
              aria-label="Search Diver Manual"
            >
              <kbd>⌘</kbd>
              <kbd>K</kbd>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="10" cy="10" r="6" />
                <path d="m15 15 5 5" />
              </svg>
            </button>
            <button
              type="button"
              className="login"
              onClick={() => jumpToChapter('systems-security')}
            >
              Portals
            </button>
            <CTA
              demo
              small
              label="SIBTF Alert"
              onClick={() => jumpToChapter('sibtf-sop')}
            />
            <CTA
              small
              label="Open Manual"
              onClick={() => jumpToChapter('overview')}
            />
            <button
              type="button"
              className="hamburger"
              onClick={() => setMobile(!mobile)}
              aria-label="Toggle menu"
            >
              {mobile ? '×' : '☰'}
            </button>
          </div>
        </nav>

        {brand && (
          <div className="brand-popover" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => {
                jumpToChapter('overview');
                setBrand(false);
              }}
            >
              Oceans Dive Manual v5 (BOS)
            </button>
            <a href="https://www.oceanstalent.com/" target="_blank" rel="noreferrer">
              Open Oceans Talent website
            </a>
            <a href="https://snifflesanditch.com/" target="_blank" rel="noreferrer">
              Open Sniffles &amp; Itch practice
            </a>
          </div>
        )}

        {panel && (
          <div
            className={`mega ${panel.twoCol ? 'two-col' : ''}`}
            onMouseEnter={() => clearTimeout(timer.current)}
          >
            <div className="mega-links">
              {panel.columns.map((col) => (
                <div className="menu-column" key={col.heading}>
                  <h3>{col.heading}</h3>
                  {col.items.map((item) =>
                    item.externalUrl ? (
                      <a
                        key={item.title}
                        href={item.externalUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => setActive(null)}
                      >
                        <span className="menu-icon">{item.code}</span>
                        <span>{item.title}</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        key={item.title}
                        onClick={() => jumpToChapter(item.chapterId)}
                      >
                        <span className="menu-icon">{item.code}</span>
                        <span>{item.title}</span>
                      </button>
                    )
                  )}
                </div>
              ))}
            </div>

            <button
              type="button"
              className="menu-ad"
              onClick={() => jumpToChapter(panel.ad.chapterId)}
            >
              <div className={`menu-ad-visual ${panel.ad.variant === 'warning' ? 'warning' : ''}`}>
                <span className="ad-kicker">{panel.ad.kicker}</span>
                <span className="ad-metric">{panel.ad.metric}</span>
              </div>
              <div className="ad-copy">
                <h3>{panel.ad.label}</h3>
                <p>{panel.ad.title}</p>
              </div>
            </button>
          </div>
        )}

        {mobile && (
          <div className="mobile-menu">
            <button type="button" onClick={() => jumpToChapter('overview')}>
              01–03. Foundation, Client &amp; Initiatives
            </button>
            <button type="button" onClick={() => jumpToChapter('communication-templates')}>
              04–07. Comms, Schedule, Systems &amp; Onboarding
            </button>
            <button type="button" onClick={() => jumpToChapter('sibtf-sop')}>
              08. SOP 01 — SIBTF Reports (July 2026 Alert)
            </button>
            <button type="button" onClick={() => jumpToChapter('qme-ame-sop')}>
              09. SOP 02 — QME &amp; AME (Initial + Follow-Up)
            </button>
            <button type="button" onClick={() => jumpToChapter('supplemental-sop')}>
              10. SOP 03 — Supplemental Reports &amp; Prescriptions
            </button>
            <button type="button" onClick={() => jumpToChapter('deposition-sop')}>
              11. SOP 04 — Deposition Preliminary Briefs
            </button>
            <button type="button" onClick={() => jumpToChapter('execution-highlighting')}>
              12. Highlighting Lab, 3-Color Tracker &amp; Folders
            </button>
            <button
              type="button"
              onClick={() => {
                setMobile(false);
                setSearch(true);
              }}
            >
              Search Manual (⌘K)
            </button>
          </div>
        )}
      </header>

      <div className="hero-content">
        <h1>
          Oceans BOS
          <br />
          Diver Manual
        </h1>
        <div className="hero-right">
          <p>
            Medico-legal operations guide for Dr. Sameer Gupta, MD — Sniffles &amp; Itch.
          </p>
          <div className="hero-buttons">
            <CTA
              label="Explore Manual"
              onClick={() => jumpToChapter('overview')}
            />
            <CTA
              demo
              label="SIBTF SOP"
              onClick={() => jumpToChapter('sibtf-sop')}
            />
          </div>

          <div
            className="cli"
            onMouseEnter={() => setCli(true)}
            onMouseLeave={() => setCli(false)}
          >
            <button
              type="button"
              className="cli-trigger"
              onClick={copyClockIn}
              onFocus={() => setCli(true)}
            >
              or copy daily Quo clock-in
              <span>
                <span className="cli-badge-icon" title="Quo Shift Updates">Q</span>
                <span className="cli-badge-icon" title="Client Gmail">M</span>
                <span className="cli-badge-icon" title="CA EAMS Portal">E</span>
              </span>
            </button>
            <div className={`tooltip ${cli ? 'visible' : ''}`}>
              <div className="tooltip-top">
                <b>Quo Clock-In (Multiple Cases)</b>
                <button type="button" onClick={copyClockIn}>
                  {copied ? 'Copied ✓' : 'Copy'}
                </button>
              </div>
              <div className="tooltip-body">
                Hi Dr. Sameer, Logging in. Today, I will be working on:{' '}
                <span>Pending supplemental reports · Pending QME prelims · Outstanding AME reports.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {search && (
        <div
          className="search-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSearch(false);
          }}
        >
          <div className="search-dialog" role="dialog" aria-label="Search Oceans Diver Manual">
            <div className="search-top">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                ref={input}
                role="combobox"
                aria-expanded="true"
                placeholder="Search SOPs, SIBTF, Quo, VPN, highlighting, portals, leave..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setSearch(false)}
                style={{ fontSize: '12px', color: '#64748b', padding: '4px 8px' }}
              >
                ESC
              </button>
            </div>

            <div className="search-tabs">
              {['All', 'SOPs', 'Templates', 'Systems'].map((t) => (
                <button
                  type="button"
                  key={t}
                  className={tab === t ? 'selected' : ''}
                  onClick={() => setTab(t)}
                >
                  {t} ({tabCounts[t]})
                </button>
              ))}
            </div>

            <div className="search-results">
              {filteredResults.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => jumpToChapter(item.chapterId)}
                >
                  <small>{item.category}</small>
                  <p>{item.title}</p>
                  <small>{item.excerpt}</small>
                </button>
              ))}
              {!filteredResults.length && (
                <p style={{ padding: '16px 4px', color: '#64748b', fontWeight: 400 }}>
                  No matching manual entries found. Try “SIBTF”, “Quo”, “VPN”, “EAMS”, or “neuropathy”.
                </p>
              )}
            </div>

            <div className="powered">
              <span>Oceans Dive Manual v5 — BOS Track (Dr. Sameer Gupta, MD)</span>
              <span>Click any result to jump directly</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
