import { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, GitBranch, Play } from 'lucide-react';
import {
  MIND_MAP_BRANCHES,
  MIND_MAP_CENTER,
  type MindMapBranch,
} from '../data/episodeInsights';
import type { SpeakerId, SpeakerProfile } from '../data/diarizedTranscript';

interface MindMapViewProps {
  speakers: Record<SpeakerId, SpeakerProfile>;
  onJumpToTimestamp: (turnId: number, startSec: number) => void;
}

type ContributionFilter = 'all' | 'host1' | 'host2';

export function MindMapView({ speakers, onJumpToTimestamp }: MindMapViewProps) {
  const [filterHost, setFilterHost] = useState<ContributionFilter>('all');
  const [collapsedBranches, setCollapsedBranches] = useState<Record<string, boolean>>({});
  const [selectedBranchId, setSelectedBranchId] = useState<string>(MIND_MAP_BRANCHES[0].id);

  const toggleBranch = (id: string) => {
    setCollapsedBranches((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAll = () => setCollapsedBranches({});
  const collapseAll = () => {
    const next: Record<string, boolean> = {};
    for (const b of MIND_MAP_BRANCHES) next[b.id] = true;
    setCollapsedBranches(next);
  };

  const visibleBranches = useMemo(() => {
    if (filterHost === 'all') return MIND_MAP_BRANCHES;
    return MIND_MAP_BRANCHES.filter((branch) =>
      branch.hostAdditions.some((add) => add.speakerId === filterHost)
    );
  }, [filterHost]);

  const totalDanSubIdeas = useMemo(
    () => MIND_MAP_BRANCHES.reduce((sum, b) => sum + b.danSubIdeas.length, 0),
    []
  );
  const totalHostAdditions = useMemo(
    () => MIND_MAP_BRANCHES.reduce((sum, b) => sum + b.hostAdditions.length, 0),
    []
  );

  const selectedBranch: MindMapBranch | undefined =
    visibleBranches.find((b) => b.id === selectedBranchId) ?? visibleBranches[0];

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Mapa Mental Colaborativo da Entrevista
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Estrutura completa das ideias do {speakers.dan.name} ({MIND_MAP_BRANCHES.length} escalas centrais ·{' '}
              {totalDanSubIdeas} desdobramentos) integradas com as {totalHostAdditions} contribuições que{' '}
              <span className="font-semibold text-blue-700">{speakers.host1.name}</span> e{' '}
              <span className="font-semibold text-amber-700">{speakers.host2.name}</span> somaram dentro de cada ramo.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={expandAll}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Expandir tudo
            </button>
            <button
              type="button"
              onClick={collapseAll}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Recolher tudo
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setFilterHost('all')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
                filterHost === 'all'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Todas as camadas
            </button>
            <button
              type="button"
              onClick={() => setFilterHost('host1')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
                filterHost === 'host1'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              O que {speakers.host1.name} somou
            </button>
            <button
              type="button"
              onClick={() => setFilterHost('host2')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
                filterHost === 'host2'
                  ? 'bg-white text-amber-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              O que {speakers.host2.name} somou
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700">
              <span className="h-2.5 w-2.5 rounded-sm bg-emerald-600" aria-hidden="true" />
              Ideia do {speakers.dan.name}
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-blue-700">
              <span className="h-2.5 w-2.5 rounded-sm bg-blue-600" aria-hidden="true" />
              Soma do {speakers.host1.name}
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-amber-700">
              <span className="h-2.5 w-2.5 rounded-sm bg-amber-600" aria-hidden="true" />
              Soma do {speakers.host2.name}
            </span>
          </div>
        </div>
      </div>

      {/* Central Mind Map Hub + Interactive Branch Overview */}
      <section aria-label="Núcleo central do mapa mental" className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="mx-auto max-w-2xl rounded-xl border-2 border-emerald-600 bg-emerald-50/40 p-5 text-center">
          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
            <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
            Nó Central do Mapa Mental
          </div>
          <h2 className="mt-1 font-display text-lg font-bold text-slate-900 sm:text-xl">
            {MIND_MAP_CENTER.title}
          </h2>
          <p className="mt-0.5 text-sm font-medium text-emerald-800">
            {MIND_MAP_CENTER.subtitle}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            {MIND_MAP_CENTER.summary}
          </p>
        </div>

        {/* Visual Connector Trunk & Quick Branch Map */}
        <div className="hidden md:flex justify-center" aria-hidden="true">
          <div className="h-6 w-px bg-slate-300" />
        </div>
        <div className="hidden md:block border-t border-slate-300 mx-8" aria-hidden="true" />

        <div className="mt-4 md:mt-0 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-7">
          {visibleBranches.map((branch) => {
            const isSelected = selectedBranch?.id === branch.id;
            return (
              <div key={`nav-${branch.id}`} className="flex flex-col items-center">
                <div className="hidden md:block h-4 w-px bg-slate-300" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => {
                    setSelectedBranchId(branch.id);
                    document.getElementById(branch.id)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                  }}
                  className={`w-full rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-emerald-600 bg-emerald-50/60 text-slate-900'
                      : 'border-slate-200 bg-slate-50/60 text-slate-700 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <div className="font-mono text-[11px] font-semibold tabular-nums text-emerald-700">
                    Escala {branch.order} · {branch.primaryTimestamp}
                  </div>
                  <div className="mt-1 text-xs font-semibold leading-snug text-slate-900">
                    {branch.title}
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Full Hierarchical Branches with Dan's Ideas + André & Paulo Additions inside every scale */}
      <div className="space-y-5">
        {visibleBranches.map((branch) => {
          const isCollapsed = Boolean(collapsedBranches[branch.id]);
          const filteredAdditions =
            filterHost === 'all'
              ? branch.hostAdditions
              : branch.hostAdditions.filter((a) => a.speakerId === filterHost);

          return (
            <section
              key={branch.id}
              id={branch.id}
              className="rounded-xl border border-slate-200 bg-white overflow-hidden"
            >
              <div className="flex flex-col gap-3 border-b border-slate-100 bg-slate-50/60 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono font-semibold text-emerald-700 tabular-nums">
                      {branch.scaleLabel}
                    </span>
                    <span className="text-slate-300">·</span>
                    <span className="font-mono text-slate-500 tabular-nums">{branch.keyMetric}</span>
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-slate-900">
                    {branch.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onJumpToTimestamp(branch.primaryTurnId, branch.primaryStartSec)}
                    className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs font-medium tabular-nums text-slate-700 hover:border-emerald-600 hover:text-emerald-700 cursor-pointer"
                  >
                    <Play className="h-2.5 w-2.5" aria-hidden="true" />
                    {branch.primaryTimestamp}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleBranch(branch.id)}
                    aria-expanded={!isCollapsed}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    {isCollapsed ? (
                      <>
                        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                        Expandir
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                        Recolher
                      </>
                    )}
                  </button>
                </div>
              </div>

              {!isCollapsed && (
                <div className="p-5 space-y-5">
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50/40 p-4">
                    <div className="text-xs font-semibold text-emerald-800">
                      Ideia central do {speakers.dan.name}
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-slate-800">
                      {branch.danThesis}
                    </p>
                  </div>

                  <div className="grid gap-6 lg:grid-cols-12">
                    {/* Left branch column: Dan's sub-ideas */}
                    <div className="min-w-0 lg:col-span-6 space-y-3">
                      <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Desdobramentos da Ideia ({speakers.dan.name})
                      </h4>
                      <div className="space-y-3 border-l border-emerald-200 pl-4">
                        {branch.danSubIdeas.map((sub) => (
                          <div
                            key={sub.id}
                            className="relative rounded-lg border border-slate-200 bg-white p-3.5"
                          >
                            <span
                              aria-hidden="true"
                              className="absolute -left-[21px] top-4 h-px w-4 bg-emerald-300"
                            />
                            <div className="flex items-start justify-between gap-2">
                              <h5 className="text-sm font-semibold text-slate-900">{sub.title}</h5>
                              <button
                                type="button"
                                onClick={() => onJumpToTimestamp(sub.turnId, sub.startSec)}
                                className="inline-flex items-center gap-1 rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[11px] tabular-nums text-slate-600 hover:border-emerald-600 hover:text-emerald-700 shrink-0 cursor-pointer"
                              >
                                <Play className="h-2.5 w-2.5" aria-hidden="true" />
                                {sub.timestamp}
                              </button>
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                              {sub.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Right branch column: What André & Paulo added to this scale of Dan's idea */}
                    <div className="min-w-0 lg:col-span-6 space-y-3">
                      <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                        O que André e Paulo Somaram Nesta Escala
                      </h4>
                      <div className="space-y-3 border-l border-slate-200 pl-4">
                        {filteredAdditions.map((add) => {
                          const isAndre = add.speakerId === 'host1';
                          const currentName =
                            isAndre ? speakers.host1.name : speakers.host2.name;

                          return (
                            <div
                              key={add.id}
                              className={`relative rounded-lg border p-3.5 ${
                                isAndre
                                  ? 'border-blue-200 bg-blue-50/30'
                                  : 'border-amber-200 bg-amber-50/30'
                              }`}
                            >
                              <span
                                aria-hidden="true"
                                className={`absolute -left-[21px] top-4 h-px w-4 ${
                                  isAndre ? 'bg-blue-300' : 'bg-amber-300'
                                }`}
                              />
                              <div className="flex items-start justify-between gap-2">
                                <div className="text-xs font-semibold">
                                  <span className={isAndre ? 'text-blue-700' : 'text-amber-700'}>
                                    + {currentName}
                                  </span>
                                  <span className="mx-1.5 text-slate-300">·</span>
                                  <span className="text-slate-900">{add.angleLabel}</span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => onJumpToTimestamp(add.turnId, add.startSec)}
                                  className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[11px] tabular-nums text-slate-600 hover:border-emerald-600 hover:text-emerald-700 shrink-0 cursor-pointer"
                                >
                                  <Play className="h-2.5 w-2.5" aria-hidden="true" />
                                  {add.timestamp}
                                </button>
                              </div>
                              <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                                {add.contribution}
                              </p>
                              <blockquote className="mt-2 rounded bg-white/80 px-2.5 py-1.5 text-xs italic text-slate-600 border border-slate-200/70">
                                “{add.quote}”
                              </blockquote>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
