import { useMemo, useState } from 'react';
import { Play, Search } from 'lucide-react';
import { EPISODE_GLOSSARY } from '../data/episodeInsights';

interface GlossaryViewProps {
  onJumpToTimestamp: (turnId: number, startSec: number) => void;
}

export function GlossaryView({ onJumpToTimestamp }: GlossaryViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [query, setQuery] = useState('');

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const item of EPISODE_GLOSSARY) set.add(item.category);
    return Array.from(set);
  }, []);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EPISODE_GLOSSARY.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (q) {
        const hay = `${item.term} ${item.category} ${item.definition} ${item.episodeContext}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedCategory, query]);

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Glossário Técnico do Episódio
            </h1>
            <p className="mt-1 text-xs text-slate-500 tabular-nums">
              {EPISODE_GLOSSARY.length} termos e conceitos de tráfego direto, VSL, IA e arquitetura aplicados na entrevista
            </p>
          </div>

          <div className="relative w-full lg:max-w-xs">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar termo no glossário..."
              aria-label="Buscar termo no glossário"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 w-fit max-w-full">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Todas ({EPISODE_GLOSSARY.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-sm font-medium text-slate-900">
            Nenhum termo encontrado para essa busca.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setQuery('');
            }}
            className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
          >
            Limpar filtros
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredItems.map((entry) => (
            <article
              key={entry.term}
              className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-display text-base font-bold text-slate-900">
                    {entry.term}
                  </h2>
                  <span className="text-xs font-medium text-emerald-700 whitespace-nowrap shrink-0">
                    {entry.category}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-slate-700">{entry.definition}</p>
                <p className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
                  <span className="font-semibold text-slate-800">No episódio: </span>
                  {entry.episodeContext}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-100">
                <span className="text-[11px] font-medium text-slate-400">Trechos:</span>
                {entry.timestamps.map((ts) => (
                  <button
                    key={`${entry.term}-${ts.label}`}
                    type="button"
                    onClick={() => onJumpToTimestamp(ts.turnId, ts.startSec)}
                    className="inline-flex items-center gap-1 rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] tabular-nums text-slate-700 hover:border-emerald-600 hover:text-emerald-700 cursor-pointer"
                  >
                    <Play className="h-2.5 w-2.5" aria-hidden="true" />
                    {ts.label}
                  </button>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
