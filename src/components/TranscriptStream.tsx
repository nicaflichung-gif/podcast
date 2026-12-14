import { useState } from 'react';
import { Check, ChevronDown, Pencil, Play, Search, X } from 'lucide-react';
import type { SpeakerId, SpeakerProfile, TranscriptTurn } from '../data/diarizedTranscript';

interface TranscriptStreamProps {
  turns: TranscriptTurn[];
  totalTurns: number;
  speakers: Record<SpeakerId, SpeakerProfile>;
  sections: string[];
  selectedSpeaker: SpeakerId | 'all';
  onSelectSpeaker: (id: SpeakerId | 'all') => void;
  selectedSection: string;
  onSelectSection: (section: string) => void;
  query: string;
  onQueryChange: (q: string) => void;
  activeTurnId: number | null;
  onSeekTurn: (turn: TranscriptTurn) => void;
  onUpdateTurnText: (id: number, text: string) => void;
  onReassignTurnSpeaker: (id: number, speakerId: SpeakerId) => void;
}

export function TranscriptStream({
  turns,
  totalTurns,
  speakers,
  sections,
  selectedSpeaker,
  onSelectSpeaker,
  selectedSection,
  onSelectSection,
  query,
  onQueryChange,
  activeTurnId,
  onSeekTurn,
  onUpdateTurnText,
  onReassignTurnSpeaker,
}: TranscriptStreamProps) {
  const [editingTurnId, setEditingTurnId] = useState<number | null>(null);
  const [draftText, setDraftText] = useState('');

  const startEdit = (turn: TranscriptTurn) => {
    setEditingTurnId(turn.id);
    setDraftText(turn.correctedText);
  };

  const commitEdit = (id: number) => {
    const trimmed = draftText.trim();
    if (trimmed) {
      onUpdateTurnText(id, trimmed);
    }
    setEditingTurnId(null);
  };

  let lastSection = '';

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <h1 className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Transcrição Diarizada
            </h1>
            <p className="mt-1 text-xs text-slate-500 tabular-nums">
              {totalTurns} turnos de fala · {sections.length} capítulos · 01:16:55 de entrevista
            </p>
          </div>
          {turns.length !== totalTurns && (
            <p className="text-xs font-medium text-emerald-700 tabular-nums">
              Exibindo {turns.length} de {totalTurns} turnos
            </p>
          )}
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
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Buscar termo, marca ou assunto (ex.: Lovable, Andromeda, VSL)..."
              aria-label="Buscar na transcrição"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none"
            />
          </div>

          <select
            value={selectedSection}
            onChange={(e) => onSelectSection(e.target.value)}
            aria-label="Filtrar por capítulo"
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

        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 w-fit max-w-full">
          <button
            type="button"
            onClick={() => onSelectSpeaker('all')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedSpeaker === 'all'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Todos
          </button>
          {(Object.values(speakers) as SpeakerProfile[]).map((sp) => (
            <button
              key={sp.id}
              type="button"
              onClick={() => onSelectSpeaker(sp.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedSpeaker === sp.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {sp.name}
            </button>
          ))}
        </div>
      </div>

      {turns.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-sm font-medium text-slate-900">
            Nenhum trecho encontrado para os filtros aplicados.
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Ajuste o termo de busca, participante ou capítulo selecionado.
          </p>
          <button
            type="button"
            onClick={() => {
              onQueryChange('');
              onSelectSpeaker('all');
              onSelectSection('all');
            }}
            className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
          >
            Limpar filtros
          </button>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-white divide-y divide-slate-100">
          {turns.map((turn) => {
            const speaker = speakers[turn.speakerId];
            const showSectionHeader = turn.section !== lastSection;
            lastSection = turn.section;
            const isActive = activeTurnId === turn.id;
            const isEditing = editingTurnId === turn.id;

            return (
              <div key={turn.id} id={`turn-${turn.id}`}>
                {showSectionHeader && (
                  <div className="border-b border-slate-100 bg-slate-50/80 px-5 py-2.5 text-xs font-semibold text-slate-700">
                    {turn.section}
                  </div>
                )}

                <article
                  className={`px-5 py-4 transition-colors ${
                    isActive ? 'bg-emerald-50/50' : 'hover:bg-slate-50/60'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => onSeekTurn(turn)}
                        aria-label={`Ir para ${turn.timestamp} no vídeo`}
                        className="inline-flex items-center gap-1 rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-xs font-medium tabular-nums text-slate-700 hover:border-emerald-600 hover:text-emerald-700 cursor-pointer"
                      >
                        <Play className="h-2.5 w-2.5" aria-hidden="true" />
                        {turn.timestamp}
                      </button>

                      <div className="relative inline-flex items-center gap-1 rounded px-1.5 py-0.5 transition-colors hover:bg-slate-100 focus-within:bg-slate-100 focus-within:ring-1 focus-within:ring-emerald-600">
                        <span
                          className="text-sm font-semibold"
                          style={{ color: speaker.colorHex }}
                        >
                          {speaker.name}
                        </span>
                        <ChevronDown
                          className="h-3.5 w-3.5 shrink-0 opacity-60"
                          style={{ color: speaker.colorHex }}
                          aria-hidden="true"
                        />
                        <select
                          value={turn.speakerId}
                          onChange={(e) =>
                            onReassignTurnSpeaker(turn.id, e.target.value as SpeakerId)
                          }
                          aria-label={`Alterar falante do turno ${turn.timestamp}`}
                          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                        >
                          {(Object.values(speakers) as SpeakerProfile[]).map((sp) => (
                            <option key={sp.id} value={sp.id} className="text-slate-900">
                              {sp.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {!isEditing && (
                      <button
                        type="button"
                        onClick={() => startEdit(turn)}
                        aria-label={`Editar texto do turno ${turn.timestamp}`}
                        className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  {isEditing ? (
                    <div className="mt-2.5 space-y-2">
                      <textarea
                        value={draftText}
                        onChange={(e) => setDraftText(e.target.value)}
                        rows={3}
                        aria-label={`Texto editado do turno ${turn.timestamp}`}
                        className="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm leading-relaxed text-slate-900 focus:border-emerald-600 focus:outline-none"
                      />
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => commitEdit(turn.id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800 cursor-pointer"
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          Salvar
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingTurnId(null)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                          Cancelar
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="mt-2 text-[15px] leading-relaxed text-slate-800">
                      {turn.correctedText}
                    </p>
                  )}
                </article>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
