import { useState } from 'react';
import { Check, ExternalLink, Pencil, Play, RotateCcw, X } from 'lucide-react';
import type { SpeakerId, SpeakerProfile } from '../data/diarizedTranscript';
import type { TranscriptStats } from '../utils/transcriptUtils';
import { computeSpeakerSharePercentages, formatSecondsToTimestamp } from '../utils/transcriptUtils';

interface VideoPlayerPanelProps {
  youtubeId: string;
  youtubeUrl: string;
  seekSec: number | null;
  speakers: Record<SpeakerId, SpeakerProfile>;
  stats: TranscriptStats;
  sections: { title: string; startSec: number }[];
  activeSection: string;
  onJumpToSection: (sec: number, title: string) => void;
  onRenameSpeaker: (id: SpeakerId, newName: string) => void;
  onResetCustomizations: () => void;
  hasCustomizations: boolean;
}

export function VideoPlayerPanel({
  youtubeId,
  youtubeUrl,
  seekSec,
  speakers,
  stats,
  sections,
  activeSection,
  onJumpToSection,
  onRenameSpeaker,
  onResetCustomizations,
  hasCustomizations,
}: VideoPlayerPanelProps) {
  const [editingSpeaker, setEditingSpeaker] = useState<SpeakerId | null>(null);
  const [draftName, setDraftName] = useState('');

  const speakerShares = computeSpeakerSharePercentages(stats.speakerWords);
  const embedSrc = `https://www.youtube.com/embed/${youtubeId}?rel=0${
    seekSec !== null ? `&start=${seekSec}&autoplay=1` : ''
  }`;

  const beginEdit = (sp: SpeakerProfile) => {
    setEditingSpeaker(sp.id);
    setDraftName(sp.name);
  };

  const commitEdit = (id: SpeakerId) => {
    const trimmed = draftName.trim();
    if (trimmed) {
      onRenameSpeaker(id, trimmed);
    }
    setEditingSpeaker(null);
  };

  return (
    <aside className="space-y-6 lg:sticky lg:top-20">
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="aspect-video w-full bg-slate-950">
          <iframe
            key={seekSec ?? 'initial'}
            title="CaktoCast #23 — Entrevista com Dan"
            src={embedSrc}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-slate-200 px-4 py-3">
          <div className="min-w-0">
            <p className="truncate text-xs font-medium text-slate-900">
              {seekSec !== null
                ? `Reproduzindo a partir de ${formatSecondsToTimestamp(seekSec)}`
                : 'Clique em qualquer tempo da transcrição para sincronizar'}
            </p>
            <p className="text-xs text-slate-500">Cakto Podcast · 01:16:55</p>
          </div>
          <a
            href={seekSec !== null ? `${youtubeUrl}&t=${seekSec}s` : youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-emerald-700 whitespace-nowrap shrink-0"
          >
            YouTube
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <section aria-labelledby="speakers-heading" className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <h2 id="speakers-heading" className="text-sm font-semibold text-slate-900">
            Vozes Diarizadas
          </h2>
          {hasCustomizations && (
            <button
              type="button"
              onClick={onResetCustomizations}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Restaurar padrão
            </button>
          )}
        </div>

        <div className="divide-y divide-slate-100">
          {(Object.values(speakers) as SpeakerProfile[]).map((sp) => {
            const count = stats.speakerCounts[sp.id] ?? 0;
            const sharePct = speakerShares[sp.id] ?? 0;
            const isEditing = editingSpeaker === sp.id;

            return (
              <div key={sp.id} className="py-3 first:pt-3 last:pb-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    {isEditing ? (
                      <div className="flex items-center gap-1.5">
                        <input
                          type="text"
                          value={draftName}
                          onChange={(e) => setDraftName(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') commitEdit(sp.id);
                            if (e.key === 'Escape') setEditingSpeaker(null);
                          }}
                          aria-label={`Renomear ${sp.name}`}
                          className="w-full rounded-md border border-slate-300 px-2 py-1 text-xs font-medium text-slate-900 focus:border-emerald-600 focus:outline-none"
                          autoFocus
                        />
                        <button
                          type="button"
                          onClick={() => commitEdit(sp.id)}
                          aria-label={`Salvar nome de ${sp.name}`}
                          className="rounded p-1 text-emerald-700 hover:bg-emerald-50 cursor-pointer"
                        >
                          <Check className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingSpeaker(null)}
                          aria-label="Cancelar edição de nome"
                          className="rounded p-1 text-slate-400 hover:bg-slate-100 cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span
                          className="text-sm font-semibold"
                          style={{ color: sp.colorHex }}
                        >
                          {sp.name}
                        </span>
                        <button
                          type="button"
                          onClick={() => beginEdit(sp)}
                          aria-label={`Renomear ${sp.name}`}
                          className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                        >
                          <Pencil className="h-3 w-3" />
                        </button>
                      </div>
                    )}
                    <p className="mt-0.5 text-xs text-slate-500">{sp.role}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {sp.description}
                    </p>
                  </div>
                  <div className="text-right font-mono text-xs tabular-nums text-slate-500 shrink-0">
                    <div className="font-medium text-slate-800">{sharePct}%</div>
                    <div>{count} turnos</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="chapters-heading" className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 id="chapters-heading" className="pb-3 border-b border-slate-100 text-sm font-semibold text-slate-900">
          Capítulos da Entrevista
        </h2>
        <div className="mt-2 max-h-72 overflow-y-auto divide-y divide-slate-100 pr-1">
          {sections.map((sec) => {
            const isCurrent = activeSection === sec.title;
            return (
              <button
                key={sec.title}
                type="button"
                onClick={() => onJumpToSection(sec.startSec, sec.title)}
                className={`flex w-full items-center justify-between gap-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                  isCurrent
                    ? 'font-semibold text-emerald-700'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span className="truncate">{sec.title}</span>
                <span className="inline-flex items-center gap-1 font-mono tabular-nums text-slate-400 shrink-0">
                  <Play className="h-2.5 w-2.5" aria-hidden="true" />
                  {formatSecondsToTimestamp(sec.startSec)}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </aside>
  );
}
