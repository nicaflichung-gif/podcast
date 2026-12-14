import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeSpeakerSharePercentages,
  computeTranscriptStats,
  exportAsMarkdown,
  exportAsSrt,
  exportAsTxt,
  filterTranscriptTurns,
  formatSecondsToTimestamp,
  formatSrtTime,
} from './transcriptUtils';
import { DEFAULT_SPEAKERS, DIARIZED_TRANSCRIPT, type TranscriptTurn } from '../data/diarizedTranscript';
import {
  DAN_EXPERTISE,
  EPISODE_GLOSSARY,
  INTERVIEWERS_EXPERTISE,
  MIND_MAP_BRANCHES,
} from '../data/episodeInsights';

test('formatSecondsToTimestamp formats mm:ss and hh:mm:ss cleanly', () => {
  assert.equal(formatSecondsToTimestamp(0), '00:00');
  assert.equal(formatSecondsToTimestamp(66), '01:06');
  assert.equal(formatSecondsToTimestamp(3661), '01:01:01');
  assert.equal(formatSrtTime(3661), '01:01:01,000');
});

test('DIARIZED_TRANSCRIPT covers entire 77-minute interview without gaps', () => {
  assert.ok(DIARIZED_TRANSCRIPT.length >= 250);
  assert.equal(DIARIZED_TRANSCRIPT[0].startSec, 0);
  const last = DIARIZED_TRANSCRIPT[DIARIZED_TRANSCRIPT.length - 1];
  assert.equal(last.timestamp, '01:16:42');
  assert.equal(last.endLine, 646);
  for (let i = 1; i < DIARIZED_TRANSCRIPT.length; i++) {
    assert.ok(
      DIARIZED_TRANSCRIPT[i].startSec >= DIARIZED_TRANSCRIPT[i - 1].startSec,
      `Monotonic timestamps failed at id ${DIARIZED_TRANSCRIPT[i].id}`
    );
  }
});

test('computeTranscriptStats aggregates speaker counts and corrections accurately', () => {
  const stats = computeTranscriptStats(DIARIZED_TRANSCRIPT);
  assert.equal(
    stats.speakerCounts.dan + stats.speakerCounts.host1 + stats.speakerCounts.host2,
    stats.totalTurns
  );
  assert.ok(stats.totalCorrections >= 150);
  assert.ok(stats.sections.length >= 10);

  const shares = computeSpeakerSharePercentages(stats.speakerWords);
  assert.equal(shares.dan + shares.host1 + shares.host2, 100);
});

test('DEFAULT_SPEAKERS identifies Dan, André, and Paulo (Etec) cleanly', () => {
  assert.equal(DEFAULT_SPEAKERS.dan.name, 'Dan (@odanvs)');
  assert.equal(DEFAULT_SPEAKERS.host1.name, 'André');
  assert.equal(DEFAULT_SPEAKERS.host2.name, 'Paulo');
  assert.match(DEFAULT_SPEAKERS.host2.role, /Etec/);
});

test('filterTranscriptTurns filters by speaker, section, and search query', () => {
  const sample: TranscriptTurn[] = [
    {
      id: 1,
      startSec: 10,
      timestamp: '00:10',
      speakerId: 'dan',
      section: 'IA',
      startLine: 1,
      endLine: 1,
      originalText: 'Usamos Lovable e Claude Code.',
      correctedText: 'Usamos Lovable e Claude Code.',
      corrections: [],
    },
    {
      id: 2,
      startSec: 20,
      timestamp: '00:20',
      speakerId: 'host1',
      section: 'Gestão',
      startLine: 2,
      endLine: 2,
      originalText: 'Como funciona a equipe?',
      correctedText: 'Como funciona a equipe?',
      corrections: [],
    },
  ];

  assert.equal(
    filterTranscriptTurns(sample, { speakerId: 'dan', section: 'all', query: '' }).length,
    1
  );
  assert.equal(
    filterTranscriptTurns(sample, { speakerId: 'all', section: 'all', query: 'lovable' }).length,
    1
  );
  assert.equal(
    filterTranscriptTurns(sample, { speakerId: 'all', section: 'Gestão', query: '' })[0].id,
    2
  );
});

test('export formatters generate valid TXT, Markdown, and SRT outputs', () => {
  const subset = DIARIZED_TRANSCRIPT.slice(0, 3);
  const txt = exportAsTxt(subset, DEFAULT_SPEAKERS, 'CaktoCast #23', 'https://youtu.be/9K1pHI-r0Ds');
  assert.ok(txt.includes('[00:00] Dan (@odanvs):'));
  const md = exportAsMarkdown(subset, DEFAULT_SPEAKERS, 'CaktoCast #23', 'https://youtu.be/9K1pHI-r0Ds');
  assert.ok(md.includes('**[00:00] Dan (@odanvs):**'));
  const srt = exportAsSrt(subset, DEFAULT_SPEAKERS);
  assert.ok(srt.includes('00:00:00,000 --> '));
});

test('episodeInsights references valid turns and maps André and Paulo contributions in every Mind Map branch', () => {
  const validIds = new Set(DIARIZED_TRANSCRIPT.map((t) => t.id));
  assert.equal(MIND_MAP_BRANCHES.length, 7);
  for (const branch of MIND_MAP_BRANCHES) {
    assert.ok(validIds.has(branch.primaryTurnId), `Missing turn ${branch.primaryTurnId}`);
    assert.ok(branch.danSubIdeas.length >= 2);
    assert.ok(branch.hostAdditions.length >= 2);
    for (const sub of branch.danSubIdeas) {
      assert.ok(validIds.has(sub.turnId), `Missing subIdea turn ${sub.turnId}`);
    }
    for (const add of branch.hostAdditions) {
      assert.ok(validIds.has(add.turnId), `Missing hostAddition turn ${add.turnId}`);
      assert.ok(add.speakerName === 'André' || add.speakerName === 'Paulo');
    }
  }
  assert.equal(INTERVIEWERS_EXPERTISE.length, 2);
  assert.equal(INTERVIEWERS_EXPERTISE[0].name, 'André');
  assert.equal(INTERVIEWERS_EXPERTISE[1].name, 'Paulo');
  assert.ok(DAN_EXPERTISE.length >= 5);
  assert.ok(EPISODE_GLOSSARY.length >= 20);
  for (const entry of EPISODE_GLOSSARY) {
    for (const ts of entry.timestamps) {
      assert.ok(validIds.has(ts.turnId), `Missing glossary turn ${ts.turnId}`);
    }
  }
});
