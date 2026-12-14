import type { SpeakerId, SpeakerProfile, TranscriptTurn } from '../data/diarizedTranscript';

export interface TranscriptFilterOptions {
  speakerId: SpeakerId | 'all';
  section: string;
  query: string;
}

export interface TranscriptStats {
  totalTurns: number;
  totalCorrections: number;
  turnsWithCorrections: number;
  speakerCounts: Record<SpeakerId, number>;
  speakerWords: Record<SpeakerId, number>;
  sections: string[];
}

export function formatSecondsToTimestamp(totalSec: number): string {
  const safe = Math.max(0, Math.floor(totalSec));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  if (h > 0) {
    return `${pad(h)}:${pad(m)}:${pad(s)}`;
  }
  return `${pad(m)}:${pad(s)}`;
}

export function formatSrtTime(totalSec: number): string {
  const safe = Math.max(0, Math.floor(totalSec));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(h)}:${pad(m)}:${pad(s)},000`;
}

export function computeTranscriptStats(turns: TranscriptTurn[]): TranscriptStats {
  const speakerCounts: Record<SpeakerId, number> = { dan: 0, host1: 0, host2: 0 };
  const speakerWords: Record<SpeakerId, number> = { dan: 0, host1: 0, host2: 0 };
  const sections: string[] = [];
  const seenSections = new Set<string>();
  let totalCorrections = 0;
  let turnsWithCorrections = 0;

  for (const t of turns) {
    speakerCounts[t.speakerId] = (speakerCounts[t.speakerId] ?? 0) + 1;
    const words = t.correctedText.trim() ? t.correctedText.trim().split(/\s+/).length : 0;
    speakerWords[t.speakerId] = (speakerWords[t.speakerId] ?? 0) + words;
    if (t.corrections.length > 0) {
      totalCorrections += t.corrections.length;
      turnsWithCorrections += 1;
    }
    if (!seenSections.has(t.section)) {
      seenSections.add(t.section);
      sections.push(t.section);
    }
  }

  return {
    totalTurns: turns.length,
    totalCorrections,
    turnsWithCorrections,
    speakerCounts,
    speakerWords,
    sections,
  };
}

export function computeSpeakerSharePercentages(
  speakerWords: Record<SpeakerId, number>
): Record<SpeakerId, number> {
  const keys = Object.keys(speakerWords) as SpeakerId[];
  const total = keys.reduce((sum, key) => sum + (speakerWords[key] ?? 0), 0);
  const result: Record<SpeakerId, number> = { dan: 0, host1: 0, host2: 0 };
  if (total <= 0) {
    return result;
  }

  const shares = keys.map((key) => {
    const exact = ((speakerWords[key] ?? 0) / total) * 100;
    const floored = Math.floor(exact);
    return { key, floored, remainder: exact - floored };
  });

  let remaining = 100 - shares.reduce((sum, item) => sum + item.floored, 0);
  const byRemainder = [...shares].sort((a, b) => b.remainder - a.remainder);
  for (let i = 0; i < byRemainder.length && remaining > 0; i += 1) {
    byRemainder[i].floored += 1;
    remaining -= 1;
  }

  for (const item of shares) {
    result[item.key] = item.floored;
  }
  return result;
}

export function filterTranscriptTurns(
  turns: TranscriptTurn[],
  options: TranscriptFilterOptions
): TranscriptTurn[] {
  const q = options.query.trim().toLowerCase();
  return turns.filter((turn) => {
    if (options.speakerId !== 'all' && turn.speakerId !== options.speakerId) {
      return false;
    }
    if (options.section !== 'all' && turn.section !== options.section) {
      return false;
    }
    if (q) {
      const hay = `${turn.correctedText} ${turn.section} ${turn.timestamp}`.toLowerCase();
      if (!hay.includes(q)) {
        return false;
      }
    }
    return true;
  });
}

export function exportAsTxt(
  turns: TranscriptTurn[],
  speakers: Record<SpeakerId, SpeakerProfile>,
  title: string,
  youtubeUrl: string
): string {
  const lines: string[] = [
    title.toUpperCase(),
    `Vídeo: ${youtubeUrl}`,
    `Participantes: ${Object.values(speakers).map((s) => s.name).join(' | ')}`,
    '='.repeat(72),
    '',
  ];
  let currentSection = '';
  for (const turn of turns) {
    if (turn.section !== currentSection) {
      currentSection = turn.section;
      lines.push('', `--- ${currentSection.toUpperCase()} ---`, '');
    }
    const name = speakers[turn.speakerId]?.name ?? turn.speakerId;
    lines.push(`[${turn.timestamp}] ${name}:`, turn.correctedText, '');
  }
  return lines.join('\n');
}

export function exportAsMarkdown(
  turns: TranscriptTurn[],
  speakers: Record<SpeakerId, SpeakerProfile>,
  title: string,
  youtubeUrl: string
): string {
  const lines: string[] = [
    `# ${title}`,
    '',
    `- **Vídeo:** ${youtubeUrl}`,
    `- **Participantes:** ${Object.values(speakers).map((s) => `**${s.name}** (${s.role})`).join(', ')}`,
    '',
  ];
  let currentSection = '';
  for (const turn of turns) {
    if (turn.section !== currentSection) {
      currentSection = turn.section;
      lines.push('', `## ${currentSection}`, '');
    }
    const name = speakers[turn.speakerId]?.name ?? turn.speakerId;
    lines.push(`**[${turn.timestamp}] ${name}:** ${turn.correctedText}`, '');
  }
  return lines.join('\n');
}

export function exportAsSrt(
  turns: TranscriptTurn[],
  speakers: Record<SpeakerId, SpeakerProfile>,
  totalDurationSec = 4615
): string {
  return turns
    .map((turn, idx) => {
      const nextStart = turns[idx + 1]?.startSec ?? Math.max(turn.startSec + 6, totalDurationSec);
      const endSec = Math.max(turn.startSec + 2, nextStart);
      const name = speakers[turn.speakerId]?.name ?? turn.speakerId;
      return `${idx + 1}\n${formatSrtTime(turn.startSec)} --> ${formatSrtTime(endSec)}\n[${name}] ${turn.correctedText}\n`;
    })
    .join('\n');
}
