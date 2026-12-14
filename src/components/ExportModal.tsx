import { useMemo, useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import type { SpeakerId, SpeakerProfile, TranscriptTurn } from '../data/diarizedTranscript';
import { exportAsMarkdown, exportAsSrt, exportAsTxt } from '../utils/transcriptUtils';

type ExportFormat = 'txt' | 'md' | 'srt' | 'json';

interface ExportModalProps {
  open: boolean;
  onClose: () => void;
  turns: TranscriptTurn[];
  speakers: Record<SpeakerId, SpeakerProfile>;
  title: string;
  youtubeUrl: string;
}

export function ExportModal({
  open,
  onClose,
  turns,
  speakers,
  title,
  youtubeUrl,
}: ExportModalProps) {
  const [format, setFormat] = useState<ExportFormat>('txt');
  const [copied, setCopied] = useState(false);

  const content = useMemo(() => {
    if (format === 'txt') return exportAsTxt(turns, speakers, title, youtubeUrl);
    if (format === 'md') return exportAsMarkdown(turns, speakers, title, youtubeUrl);
    if (format === 'srt') return exportAsSrt(turns, speakers);
    const cleanTurns = turns.map((t) => ({
      id: t.id,
      timestamp: t.timestamp,
      startSec: t.startSec,
      speakerId: t.speakerId,
      speakerName: speakers[t.speakerId]?.name ?? t.speakerId,
      section: t.section,
      text: t.correctedText,
    }));
    return JSON.stringify({ title, youtubeUrl, speakers, turns: cleanTurns }, null, 2);
  }, [format, turns, speakers, title, youtubeUrl]);

  if (!open) return null;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownload = () => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `caktocast23_dan_diarizada.${format}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
    >
      <div className="flex max-h-[85vh] w-full max-w-2xl flex-col rounded-xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <h2 id="export-modal-title" className="font-display text-base font-bold text-slate-900">
              Exportar Transcrição Diarizada
            </h2>
            <p className="text-xs text-slate-500 tabular-nums">
              {turns.length} turnos · Inclui edições e nomes de falantes personalizados
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de exportação"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-5 py-3">
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            {(['txt', 'md', 'srt', 'json'] as ExportFormat[]).map((fmt) => (
              <button
                key={fmt}
                type="button"
                onClick={() => setFormat(fmt)}
                className={`rounded-md px-3 py-1 text-xs font-semibold uppercase cursor-pointer ${
                  format === fmt
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                .{fmt}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-700" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copiado' : 'Copiar'}
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Baixar .{format}
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-slate-700">
            {content.slice(0, 12000)}
            {content.length > 12000 ? '\n\n... [Prévia truncada; o arquivo baixado contém os 100% da entrevista]' : ''}
          </pre>
        </div>
      </div>
    </div>
  );
}
