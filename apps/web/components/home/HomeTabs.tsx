'use client';

import { useState } from 'react';
import Badge from '@/components/ui/Badge';

const keyMoments = [
  { time: '08:14', label: 'Customer concern on delays', tone: 'tense' as const },
  { time: '14:42', label: 'Agent acknowledged impact', tone: 'positive' as const },
  { time: '22:05', label: 'Pricing clarification requested', tone: 'neutral' as const }
];

const transcriptPreview = [
  {
    speaker: 'Speaker 1',
    toneClass: 'text-speaker1',
    line: '“We’ve been waiting two weeks and still don’t have a delivery date.”'
  },
  {
    speaker: 'Speaker 2',
    toneClass: 'text-speaker2',
    line: '“Thank you for flagging that. Let me outline where we are and what I can commit to today.”'
  }
];

type TabKey = 'analysis' | 'transcription';

export default function HomeTabs() {
  const [activeTab, setActiveTab] = useState<TabKey>('analysis');

  return (
    <>
      <div className="rounded-3xl border border-border bg-surface/90 p-2">
        <div className="flex flex-wrap gap-2">
          {(['analysis', 'transcription'] as TabKey[]).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                activeTab === tab
                  ? 'bg-elevated text-text-primary shadow-[0_10px_20px_rgba(59,54,52,0.12)]'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {tab === 'analysis' ? 'Analysis' : 'Transcription'}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'analysis' ? (
        <>
          <div className="ml-auto max-w-lg rounded-3xl border border-border bg-elevated px-5 py-4 text-sm text-text-secondary shadow-[0_10px_25px_rgba(59,54,52,0.08)]">
            Please summarize the call, highlight any tense moments, and offer coaching
            suggestions with rewrites.
          </div>

          <div className="rounded-3xl border border-border bg-surface/90 p-6 shadow-[0_20px_40px_rgba(59,54,52,0.08)]">
            <p className="text-xs uppercase tracking-[0.2em] text-text-muted">Summary</p>
            <h2 className="mt-2 text-xl font-semibold text-text-primary">
              The customer felt unheard on delivery timing, but the agent de-escalated
              effectively once expectations were clarified.
            </h2>
            <p className="mt-3 text-sm text-text-secondary">
              The tone shifted from tense to collaborative after the agent restated the
              customer’s goal and outlined next steps.
            </p>
          </div>

          <div className="rounded-3xl border border-border bg-surface/90 p-6">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.2em] text-text-muted">Key moments</p>
              <span className="text-xs text-text-muted">Evidence-first</span>
            </div>
            <ul className="mt-4 space-y-3">
              {keyMoments.map((moment) => (
                <li
                  key={moment.time}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-elevated px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-text-primary">{moment.label}</p>
                    <p className="text-xs text-text-muted">Timestamp {moment.time}</p>
                  </div>
                  <Badge tone={moment.tone}>{moment.tone}</Badge>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-border bg-surface/90 p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-text-muted">Coaching</p>
            <div className="mt-4 space-y-4">
              <div className="rounded-2xl border border-border bg-elevated px-4 py-4">
                <p className="text-sm font-semibold text-text-primary">
                  Lead with empathy before logistics.
                </p>
                <p className="mt-2 text-sm text-text-secondary">
                  The agent answered with process details, which felt transactional to the
                  customer.
                </p>
                <div className="mt-3 rounded-2xl bg-neutral/40 px-4 py-3 text-sm text-text-secondary">
                  Try instead: “I hear how disruptive the delay is. Let me share a clear
                  timeline and options.”
                </div>
              </div>
              <div className="rounded-2xl border border-border bg-elevated px-4 py-4">
                <p className="text-sm font-semibold text-text-primary">
                  Confirm next steps explicitly.
                </p>
                <p className="mt-2 text-sm text-text-secondary">
                  The customer asked for a follow-up email but did not receive a clear
                  commitment.
                </p>
                <div className="mt-3 rounded-2xl bg-neutral/40 px-4 py-3 text-sm text-text-secondary">
                  Try instead: “I’ll send the summary by 4 PM today and confirm tomorrow’s
                  pickup window.”
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="rounded-3xl border border-border bg-surface/90 p-6">
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.2em] text-text-muted">Transcription</p>
            <span className="text-xs text-text-muted">Auto-generated</span>
          </div>
          <div className="mt-4 space-y-3 text-sm">
            {transcriptPreview.map((item) => (
              <div key={item.line} className="rounded-2xl border border-border bg-elevated px-4 py-3">
                <p className={`text-xs uppercase tracking-[0.2em] ${item.toneClass}`}>
                  {item.speaker}
                </p>
                <p className="mt-2 text-text-secondary">{item.line}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
