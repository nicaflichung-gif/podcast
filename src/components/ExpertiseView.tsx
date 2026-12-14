import { useState } from 'react';
import { Play } from 'lucide-react';
import { DAN_EXPERTISE, INTERVIEWERS_EXPERTISE, type ExpertisePillar } from '../data/episodeInsights';
import type { SpeakerId, SpeakerProfile } from '../data/diarizedTranscript';

interface ExpertiseViewProps {
  mode: 'hosts' | 'dan';
  speakers: Record<SpeakerId, SpeakerProfile>;
  onJumpToTimestamp: (turnId: number, startSec: number) => void;
}

function PillarCard({
  pillar,
  accentColor,
  onJumpToTimestamp,
}: {
  pillar: ExpertisePillar;
  accentColor: string;
  onJumpToTimestamp: (turnId: number, startSec: number) => void;
}) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
      <div>
        <h3 className="font-display text-base font-bold text-slate-900">{pillar.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{pillar.summary}</p>
        <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium" style={{ color: accentColor }}>
          {pillar.keyIndicators.map((ind, idx) => (
            <span key={ind}>
              {idx > 0 && <span className="mr-3 text-slate-300">·</span>}
              {ind}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-2.5 border-t border-slate-100 pt-3.5">
        <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
          Evidências na Entrevista
        </div>
        {pillar.evidences.map((ev, idx) => (
          <div key={`${pillar.id}-ev-${idx}`} className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-700">{ev.context}</span>
              <button
                type="button"
                onClick={() => onJumpToTimestamp(ev.turnId, ev.startSec)}
                className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] tabular-nums text-slate-700 hover:border-emerald-600 hover:text-emerald-700 shrink-0 cursor-pointer"
              >
                <Play className="h-2.5 w-2.5" aria-hidden="true" />
                {ev.timestamp}
              </button>
            </div>
            <p className="text-xs italic leading-relaxed text-slate-600">“{ev.quote}”</p>
          </div>
        ))}
      </div>
    </article>
  );
}

export function ExpertiseView({ mode, speakers, onJumpToTimestamp }: ExpertiseViewProps) {
  const [hostFilter, setHostFilter] = useState<'all' | 'host1' | 'host2'>('all');

  if (mode === 'dan') {
    return (
      <div className="space-y-6">
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <div className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                Perfil de Domínio do Entrevistado
              </div>
              <h1 className="mt-1 font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Expertises do {speakers.dan.name}
              </h1>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Síntese das competências práticas demonstradas por Dan na condução da Wave — desde escala de mídia paga e engenharia de VSL até adoção interna de agentes de IA e cultura de gestão de alta performance.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-slate-100 pt-4 lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0 shrink-0">
              <div>
                <div className="font-mono text-base font-bold tabular-nums text-slate-900">$100K–300K</div>
                <div className="text-[11px] text-slate-500">Escala diária (EUA)</div>
              </div>
              <div>
                <div className="font-mono text-base font-bold tabular-nums text-slate-900">70+ pessoas</div>
                <div className="text-[11px] text-slate-500">20+ gestores</div>
              </div>
              <div>
                <div className="font-mono text-base font-bold tabular-nums text-slate-900">80 / 20</div>
                <div className="text-[11px] text-slate-500">Variações vs. novos</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {DAN_EXPERTISE.map((pillar) => (
            <PillarCard
              key={pillar.id}
              pillar={pillar}
              accentColor={speakers.dan.colorHex}
              onJumpToTimestamp={onJumpToTimestamp}
            />
          ))}
        </div>
      </div>
    );
  }

  const visibleProfiles =
    hostFilter === 'all'
      ? INTERVIEWERS_EXPERTISE
      : INTERVIEWERS_EXPERTISE.filter((p) => p.speakerId === hostFilter);

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Mapeamento Técnico & Editorial dos Apresentadores
            </div>
            <h1 className="mt-1 font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Expertises de {speakers.host1.name} e {speakers.host2.name}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Domínios de conhecimento demonstrados pelos dois entrevistadores em negócios, tráfego pago, algoritmo Andromeda, engenharia de agentes e arquitetura escalável.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 w-fit shrink-0">
            <button
              type="button"
              onClick={() => setHostFilter('all')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
                hostFilter === 'all'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ambos
            </button>
            <button
              type="button"
              onClick={() => setHostFilter('host1')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
                hostFilter === 'host1'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {speakers.host1.name}
            </button>
            <button
              type="button"
              onClick={() => setHostFilter('host2')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
                hostFilter === 'host2'
                  ? 'bg-white text-amber-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {speakers.host2.name} (Etec)
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        {visibleProfiles.map((profile) => {
          const sp = speakers[profile.speakerId];
          return (
            <section key={profile.speakerId} className="space-y-4">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h2
                      className="font-display text-lg font-bold"
                      style={{ color: sp.colorHex }}
                    >
                      {sp.name} — {profile.headline}
                    </h2>
                    <p className="text-xs font-medium text-slate-500">{sp.role}</p>
                  </div>
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {profile.pillars.length} áreas de expertise mapeadas
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {profile.overview}
                </p>
              </div>

              <div className="grid gap-5 lg:grid-cols-2">
                {profile.pillars.map((pillar) => (
                  <PillarCard
                    key={pillar.id}
                    pillar={pillar}
                    accentColor={sp.colorHex}
                    onJumpToTimestamp={onJumpToTimestamp}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
