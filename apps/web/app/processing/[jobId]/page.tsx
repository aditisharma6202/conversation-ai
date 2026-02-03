'use client';

import Link from 'next/link';
import { useJobStatus } from '@/hooks/useJobStatus';
import { getStatusCopy, resultsPath } from '@/lib/jobs';

export default function ProcessingPage({
  params
}: {
  params: { jobId: string };
}) {
  const { status, progress, isComplete } = useJobStatus(params.jobId);

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm uppercase tracking-[0.2em] text-text-muted">Processing</p>
        <h1 className="text-3xl font-semibold text-text-primary">{getStatusCopy(status)}</h1>
        <p className="text-text-secondary">
          Job ID: <span className="font-mono text-text-primary">{params.jobId}</span>
        </p>
      </div>
      <div className="rounded-3xl border border-border bg-surface/80 p-6">
        <div className="flex items-center justify-between text-sm text-text-secondary">
          <span>Progress</span>
          <span>{progress}%</span>
        </div>
        <div className="mt-3 h-2 w-full rounded-full bg-border">
          <div
            className="h-2 rounded-full bg-primary transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
      {isComplete ? (
        <Link
          href={resultsPath(params.jobId, 'transcript')}
          className="inline-flex items-center rounded-2xl bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-hover active:bg-primary-pressed"
        >
          View results
        </Link>
      ) : (
        <p className="text-sm text-text-muted">
          Keep this tab open. We will take you to results when ready.
        </p>
      )}
    </section>
  );
}
