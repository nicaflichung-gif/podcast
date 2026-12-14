import { useMemo, useState } from 'react';
import { Play, Search } from 'lucide-react';
import type { SpeakerId, SpeakerProfile, TranscriptTurn } from '../data/diarizedTranscript';

interface InterviewersViewProps {
  turns: TranscriptTurn[];
  speakers: Record<SpeakerId, SpeakerProfile>;
  onJumpToTurn: (turn: TranscriptTurn) => void;
}

export function InterviewersView({
  turns,
  speakers,
  onJumpToTurn,
}: InterviewersViewProps) {
  const [selectedHost, setSelectedHost] = useState<'all' | 'host1' | 'host2'>('all');
  const [selectedSection, setSelectedSection] = useState<string>('all');
  const [query, setQuery] = useState('');

  const turnById = useMemo(() => {
    const map = new Map<number, TranscriptTurn>();
    for (const t of turns) map.set(t.id, t);
    return map;
  }, [turns]);

  const hostTurns = useMemo(
    () => turns.filter((t) => t.speakerId === 'host1' || t.speakerId === 'host2'),
    [turns]
  );

  const sections = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const t of hostTurns) {
      if (!seen.has(t.section)) {
        seen.add(t.section);
        list.push(t.section);
      }
    }
    return list;
  }, [hostTurns]);

  const andreCount = useMemo(
    () => hostTurns.filter((t) => t.speakerId === 'host1').length,
    [hostTurns]
  );
  const pauloCount = useMemo(
    () => hostTurns.filter((t) => t.speakerId === 'host2').length,
    [hostTurns]
  );

  const filteredTurns = useMemo(() => {
    const q = query.trim().toLowerCase();
    return hostTurns.filter((t) => {
      if (selectedHost !== 'all' && t.speakerId !== selectedHost) return false;
      if (selectedSection !== 'all' && t.section !== selectedSection) return false;
      if (q) {
        const hay = `${t.correctedText} ${t.section} ${t.timestamp}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [hostTurns, selectedHost, selectedSection, query]);

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Tudo o que os Entrevistadores Falaram
            </h1>
            <p className="mt-1 text-xs text-slate-500 tabular-nums">
              {hostTurns.length} intervenções registradas · {speakers.host1.name} ({andreCount}) ·{' '}
              {speakers.host2.name} ({pauloCount})
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 w-fit">
            <button
              type="button"
              onClick={() => setSelectedHost('all')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
                selectedHost === 'all'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ambos ({hostTurns.length})
            </button>
            <button
              type="button"
              onClick={() => setSelectedHost('host1')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
                selectedHost === 'host1'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {speakers.host1.name} ({andreCount})
            </button>
            <button
              type="button"
              onClick={() => setSelectedHost('host2')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
                selectedHost === 'host2'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {speakers.host2.name} ({pauloCount})
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar pergunta, comentário ou tema dos apresentadores..."
              aria-label="Buscar falas dos entrevistadores"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none"
            />
          </div>

          <select
            value={selectedSection}
            onChange={(e) => setSelectedSection(e.target.value)}
            aria-label="Filtrar falas dos entrevistadores por capítulo"
            className="w-full min-w-0 max-w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-emerald-600 focus:outline-none lg:max-w-xs"
          >
            <option value="all">Todos os capítulos ({sections.length})</option>
            {sections.map((sec) => (
              <option key={sec} value={sec}>
                {sec}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filteredTurns.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-sm font-medium text-slate-900">
            Nenhuma fala dos entrevistadores corresponde ao filtro atual.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedHost('all');
              setSelectedSection('all');
              setQuery('');
            }}
            className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
          >
            Limpar filtros
          </button>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-white divide-y divide-slate-100">
          {filteredTurns.map((turn) => {
            const sp = speakers[turn.speakerId];
            const nextTurn = turnById.get(turn.id + 1);
            const danResponse =
              nextTurn && nextTurn.speakerId === 'dan' ? nextTurn : null;

            return (
              <article key={turn.id} className="p-5 hover:bg-slate-50/60 transition-colors">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onJumpToTurn(turn)}
                      className="inline-flex items-center gap-1 rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-xs font-medium tabular-nums text-slate-700 hover:border-emerald-600 hover:text-emerald-700 cursor-pointer"
                    >
                      <Play className="h-2.5 w-2.5" aria-hidden="true" />
                      {turn.timestamp}
                    </button>
                    <span className="text-sm font-semibold" style={{ color: sp.colorHex }}>
                      {sp.name}
                    </span>
                    <span className="text-xs text-slate-400">·</span>
                    <span className="text-xs text-slate-500">{sp.role}</span>
                  </div>
                  <span className="text-xs font-medium text-slate-500">{turn.section}</span>
                </div>

                <p className="mt-2.5 text-[15px] leading-relaxed text-slate-900">
                  {turn.correctedText}
                </p>

                {danResponse && (
                  <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600">
                    <span className="font-semibold text-emerald-700">
                      Resposta do {speakers.dan.name} ({danResponse.timestamp}):{' '}
                    </span>
                    <span className="line-clamp-2">{danResponse.correctedText}</span>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
