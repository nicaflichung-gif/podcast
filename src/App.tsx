import { useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_SPEAKERS,
  DIARIZED_TRANSCRIPT,
  VIDEO_METADATA,
  type SpeakerId,
  type SpeakerProfile,
  type TranscriptTurn,
} from './data/diarizedTranscript';
import { computeTranscriptStats, filterTranscriptTurns } from './utils/transcriptUtils';
import { TopHeader, type AppTab } from './components/TopHeader';
import { VideoPlayerPanel } from './components/VideoPlayerPanel';
import { TranscriptStream } from './components/TranscriptStream';
import { InterviewersView } from './components/InterviewersView';
import { MindMapView } from './components/MindMapView';
import { ExpertiseView } from './components/ExpertiseView';
import { GlossaryView } from './components/GlossaryView';
import { ExportModal } from './components/ExportModal';

const STORAGE_TURNS_KEY = 'caktocast23_custom_turns_v2';
const STORAGE_SPEAKERS_KEY = 'caktocast23_custom_speakers_v2';

interface CustomOverrides {
  textById?: Record<number, string>;
  speakerById?: Record<number, SpeakerId>;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('transcript');
  const [seekSec, setSeekSec] = useState<number | null>(null);
  const [activeTurnId, setActiveTurnId] = useState<number | null>(null);
  const [exportOpen, setExportOpen] = useState(false);

  const [selectedSpeaker, setSelectedSpeaker] = useState<SpeakerId | 'all'>('all');
  const [selectedSection, setSelectedSection] = useState('all');
  const [query, setQuery] = useState('');

  const [speakerNames, setSpeakerNames] = useState<Partial<Record<SpeakerId, string>>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_SPEAKERS_KEY);
      return saved ? (JSON.parse(saved) as Partial<Record<SpeakerId, string>>) : {};
    } catch {
      return {};
    }
  });

  const [overrides, setOverrides] = useState<CustomOverrides>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_TURNS_KEY);
      return saved ? (JSON.parse(saved) as CustomOverrides) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SPEAKERS_KEY, JSON.stringify(speakerNames));
    } catch {
      // Ignore storage quota errors
    }
  }, [speakerNames]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_TURNS_KEY, JSON.stringify(overrides));
    } catch {
      // Ignore storage quota errors
    }
  }, [overrides]);

  const speakers = useMemo<Record<SpeakerId, SpeakerProfile>>(() => {
    return {
      dan: { ...DEFAULT_SPEAKERS.dan, name: speakerNames.dan || DEFAULT_SPEAKERS.dan.name },
      host1: { ...DEFAULT_SPEAKERS.host1, name: speakerNames.host1 || DEFAULT_SPEAKERS.host1.name },
      host2: { ...DEFAULT_SPEAKERS.host2, name: speakerNames.host2 || DEFAULT_SPEAKERS.host2.name },
    };
  }, [speakerNames]);

  const turns = useMemo<TranscriptTurn[]>(() => {
    return DIARIZED_TRANSCRIPT.map((turn) => ({
      ...turn,
      speakerId: overrides.speakerById?.[turn.id] ?? turn.speakerId,
      correctedText: overrides.textById?.[turn.id] ?? turn.correctedText,
    }));
  }, [overrides]);

  const stats = useMemo(() => computeTranscriptStats(turns), [turns]);

  const sectionStarts = useMemo(() => {
    const seen = new Set<string>();
    const list: { title: string; startSec: number }[] = [];
    for (const t of turns) {
      if (!seen.has(t.section)) {
        seen.add(t.section);
        list.push({ title: t.section, startSec: t.startSec });
      }
    }
    return list;
  }, [turns]);

  const filteredTurns = useMemo(
    () =>
      filterTranscriptTurns(turns, {
        speakerId: selectedSpeaker,
        section: selectedSection,
        query,
      }),
    [turns, selectedSpeaker, selectedSection, query]
  );

  const activeSection = useMemo(() => {
    if (activeTurnId !== null) {
      const found = turns.find((t) => t.id === activeTurnId);
      if (found) return found.section;
    }
    return selectedSection !== 'all' ? selectedSection : sectionStarts[0]?.title ?? '';
  }, [activeTurnId, turns, selectedSection, sectionStarts]);

  const hasCustomizations =
    Object.keys(speakerNames).length > 0 ||
    Object.keys(overrides.textById ?? {}).length > 0 ||
    Object.keys(overrides.speakerById ?? {}).length > 0;

  const handleRenameSpeaker = (id: SpeakerId, newName: string) => {
    setSpeakerNames((prev) => ({ ...prev, [id]: newName }));
  };

  const handleUpdateTurnText = (id: number, text: string) => {
    setOverrides((prev) => ({
      ...prev,
      textById: { ...(prev.textById ?? {}), [id]: text },
    }));
  };

  const handleReassignTurnSpeaker = (id: number, speakerId: SpeakerId) => {
    setOverrides((prev) => ({
      ...prev,
      speakerById: { ...(prev.speakerById ?? {}), [id]: speakerId },
    }));
  };

  const handleResetCustomizations = () => {
    setSpeakerNames({});
    setOverrides({});
  };

  const handleSeekTurn = (turn: TranscriptTurn) => {
    setSeekSec(turn.startSec);
    setActiveTurnId(turn.id);
    if (activeTab !== 'transcript') {
      setActiveTab('transcript');
      setSelectedSpeaker('all');
      setSelectedSection('all');
      setQuery('');
      setTimeout(() => {
        document.getElementById(`turn-${turn.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    }
  };

  const handleJumpToTimestamp = (turnId: number, startSec: number) => {
    setSeekSec(startSec);
    setActiveTurnId(turnId);
    setActiveTab('transcript');
    setSelectedSpeaker('all');
    setSelectedSection('all');
    setQuery('');
    setTimeout(() => {
      document.getElementById(`turn-${turnId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  };

  const handleJumpToSection = (sec: number, title: string) => {
    setSeekSec(sec);
    const firstInSec = turns.find((t) => t.section === title);
    if (firstInSec) {
      setActiveTurnId(firstInSec.id);
      if (activeTab !== 'transcript') {
        setActiveTab('transcript');
      }
      setTimeout(() => {
        document.getElementById(`turn-${firstInSec.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    }
  };

  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-900">
      <TopHeader
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenExport={() => setExportOpen(true)}
      />

      <main className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">
        {activeTab === 'transcript' && (
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            <div className="min-w-0 lg:col-span-4">
              <VideoPlayerPanel
                youtubeId={VIDEO_METADATA.youtubeId}
                youtubeUrl={VIDEO_METADATA.youtubeUrl}
                seekSec={seekSec}
                speakers={speakers}
                stats={stats}
                sections={sectionStarts}
                activeSection={activeSection}
                onJumpToSection={handleJumpToSection}
                onRenameSpeaker={handleRenameSpeaker}
                onResetCustomizations={handleResetCustomizations}
                hasCustomizations={hasCustomizations}
              />
            </div>

            <div className="min-w-0 lg:col-span-8">
              <TranscriptStream
                turns={filteredTurns}
                totalTurns={stats.totalTurns}
                speakers={speakers}
                sections={stats.sections}
                selectedSpeaker={selectedSpeaker}
                onSelectSpeaker={setSelectedSpeaker}
                selectedSection={selectedSection}
                onSelectSection={setSelectedSection}
                query={query}
                onQueryChange={setQuery}
                activeTurnId={activeTurnId}
                onSeekTurn={handleSeekTurn}
                onUpdateTurnText={handleUpdateTurnText}
                onReassignTurnSpeaker={handleReassignTurnSpeaker}
              />
            </div>
          </div>
        )}

        {activeTab === 'interviewers' && (
          <InterviewersView
            turns={turns}
            speakers={speakers}
            onJumpToTurn={handleSeekTurn}
          />
        )}

        {activeTab === 'mindmap' && (
          <MindMapView
            speakers={speakers}
            onJumpToTimestamp={handleJumpToTimestamp}
          />
        )}

        {activeTab === 'hosts-expertise' && (
          <ExpertiseView
            mode="hosts"
            speakers={speakers}
            onJumpToTimestamp={handleJumpToTimestamp}
          />
        )}

        {activeTab === 'dan-expertise' && (
          <ExpertiseView
            mode="dan"
            speakers={speakers}
            onJumpToTimestamp={handleJumpToTimestamp}
          />
        )}

        {activeTab === 'glossary' && (
          <GlossaryView onJumpToTimestamp={handleJumpToTimestamp} />
        )}
      </main>

      <footer className="mt-12 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span>
            {VIDEO_METADATA.title} · {VIDEO_METADATA.channel}
          </span>
          <div className="flex items-center gap-4">
            <a
              href="/assets/entrevista_com_dan_diarizada.txt"
              download
              className="font-medium text-slate-700 hover:text-emerald-700"
            >
              Baixar .txt
            </a>
            <a
              href="/assets/entrevista_com_dan_diarizada.md"
              download
              className="font-medium text-slate-700 hover:text-emerald-700"
            >
              Baixar .md
            </a>
          </div>
        </div>
      </footer>

      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        turns={turns}
        speakers={speakers}
        title={VIDEO_METADATA.title}
        youtubeUrl={VIDEO_METADATA.youtubeUrl}
      />
    </div>
  );
}
