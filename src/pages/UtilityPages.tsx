import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Maximize2, Minimize2, Printer } from 'lucide-react';
import { AGENDA_DAY_TABS, ENTERPRISE_SCHEDULE } from '../data/innerPagesData';
import { AppLink } from '../router/Router';
import { assetUrl } from '../utils/assetUrl';

/* ================= /agenda-display — FULLSCREEN TV AGENDA DISPLAY ================= */

export const AgendaDisplayPage: React.FC = () => {
  const [activeDayKey, setActiveDayKey] = useState(AGENDA_DAY_TABS[0].key);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const dayIndex = AGENDA_DAY_TABS.findIndex((d) => d.key === activeDayKey) + 1;
  const activeDay = AGENDA_DAY_TABS[dayIndex - 1] || AGENDA_DAY_TABS[0];

  const columns = useMemo(() => {
    const items = ENTERPRISE_SCHEDULE.filter((s) => s.dayKey === activeDayKey);
    const colCount = items.length > 8 ? 4 : 3;
    const perCol = Math.ceil(items.length / colCount);
    const result: typeof items[] = [];
    for (let i = 0; i < colCount; i++) {
      const slice = items.slice(i * perCol, (i + 1) * perCol);
      if (slice.length > 0) result.push(slice);
    }
    return result;
  }, [activeDayKey]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  return (
    <div className="min-h-screen bg-[#08121E] text-white flex flex-col">
      {/* Control Toolbar (Hidden in TV Fullscreen & Print) */}
      {!isFullscreen && (
        <div className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-4 border-b border-white/12 bg-[#08121E]/95 px-5 py-3.5 backdrop-blur-md print:hidden">
          <div className="flex items-center gap-3">
            <AppLink
              to="/agenda/agenda"
              className="inline-flex h-9 items-center gap-1.5 rounded-[4px] border border-[#66A5D4]/35 px-3.5 text-[13px] font-semibold text-[#CCE1F1] hover:border-[#33B1BD] hover:text-[#33B1BD]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Agenda</span>
            </AppLink>

            <div className="flex items-center gap-1.5 rounded-[4px] border border-white/12 bg-white/[0.04] p-1">
              {AGENDA_DAY_TABS.map((day, idx) => (
                <button
                  key={day.key}
                  type="button"
                  onClick={() => setActiveDayKey(day.key)}
                  className={`rounded-[3px] px-4 py-1.5 text-[12.5px] font-bold transition-colors cursor-pointer ${
                    activeDayKey === day.key
                      ? 'bg-[#0069B8] text-white'
                      : 'text-[#CCE1F1] hover:text-white'
                  }`}
                >
                  Day {idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex h-9 items-center gap-2 rounded-[4px] border border-[#66A5D4]/35 bg-[#002A4A]/50 px-4 text-[13px] font-semibold text-white hover:border-[#33B1BD] hover:text-[#33B1BD] cursor-pointer"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              className="inline-flex h-9 items-center gap-2 rounded-[4px] bg-[#F15928] px-4 text-[13px] font-bold text-white hover:bg-[#C14720] cursor-pointer"
            >
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
              <span>TV Fullscreen</span>
            </button>
          </div>
        </div>
      )}

      {isFullscreen && (
        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label="Exit fullscreen"
          className="fixed bottom-4 right-4 z-50 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#08121E]/80 text-[#33B1BD] opacity-40 transition-opacity hover:opacity-100 cursor-pointer"
        >
          <Minimize2 className="h-4 w-4" aria-hidden="true" />
        </button>
      )}

      {/* TV Agenda Canvas */}
      <div className="flex flex-1 flex-col bg-[#F7F9FC] text-[#08121E]">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b-[3px] border-[#009EAD] bg-[#08121E] px-6 py-5 sm:px-10 text-white">
          <img
            src={assetUrl('/assets/logos/wais-27-enterprise-mumbai-White.svg')}
            alt="World AI Show — Enterprise"
            className="h-12 sm:h-16 w-auto object-contain"
          />
          <div className="text-center">
            <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#33B1BD]">
              {activeDay.dateFormatted} · Mumbai, India
            </div>
            <h1 className="mt-1 font-display text-[22px] sm:text-[32px] font-bold tracking-[-0.02em] text-white">
              Conference Agenda – Day {dayIndex}: {activeDay.theme}
            </h1>
          </div>
          <img
            src={assetUrl('/assets/logos/Trescon-org.svg')}
            alt="Trescon"
            className="h-10 sm:h-14 w-auto object-contain opacity-95"
          />
        </header>

        <div
          className={`grid flex-1 gap-6 p-6 sm:p-8 ${
            columns.length === 4
              ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-4'
              : 'grid-cols-1 md:grid-cols-3'
          }`}
        >
          {columns.map((col, cIdx) => (
            <div
              key={cIdx}
              className={`flex flex-col divide-y divide-[#CCE1F1] ${
                cIdx < columns.length - 1 ? 'xl:border-r xl:border-[#CCE1F1] xl:pr-6' : ''
              }`}
            >
              {col.map((session) => (
                <article key={session.id} className="py-3.5 first:pt-0">
                  <div className="flex flex-wrap items-center gap-2 text-[12px] font-bold uppercase tracking-[0.06em]">
                    <span className="text-[#08121E] tabular-nums">
                      {session.startTime} – {session.endTime}
                    </span>
                    <span className="text-[#0069B8]">• {session.typeTitle}</span>
                  </div>
                  <h2 className="mt-1 font-display text-[15px] font-bold leading-snug text-[#08121E]">
                    {session.title}
                  </h2>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-[#334A63]">
                    {session.location}
                  </p>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ================= /session-tracker — EMBEDDED SESSION TRACKER APP ================= */

export const SessionTrackerPage: React.FC = () => {
  return (
    <div className="fixed inset-0 h-full w-full bg-[#08121E] overflow-hidden">
      <iframe
        src={assetUrl('/session-tracker-app/index.html')}
        className="absolute inset-0 h-full w-full border-none"
        title="Session Tracker"
        allow="camera; microphone"
      />
      <AppLink
        to="/"
        className="fixed bottom-4 left-4 z-50 inline-flex h-10 items-center gap-2 rounded-[4px] border border-[#009EAD]/45 bg-[#08121E]/90 px-4 text-[12.5px] font-semibold text-[#33B1BD] shadow-lg backdrop-blur-md hover:border-[#33B1BD]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Home</span>
      </AppLink>
    </div>
  );
};
