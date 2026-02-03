import Link from 'next/link';
import { getResultsTabs, resultsPath } from '@/lib/jobs';

export default async function ResultsLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ jobId: string }>;
}) {
  const { jobId } = await params;
  const tabs = getResultsTabs();

  return (
    <section className="space-y-8">
      <div className="space-y-2">
        <p className="text-sm uppercase tracking-[0.2em] text-text-muted">Results</p>
        <h1 className="text-3xl font-semibold text-text-primary">Conversation analysis</h1>
        <p className="text-sm text-text-muted">
          Job ID: <span className="font-mono text-text-primary">{jobId}</span>
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <Link
            key={tab.value}
            href={resultsPath(jobId, tab.value)}
            className="rounded-full border border-border bg-surface px-4 py-2 text-sm text-text-secondary transition hover:border-text-muted"
          >
            {tab.label}
          </Link>
        ))}
      </div>
      <div className="rounded-3xl border border-border bg-surface/80 p-6 shadow-[0_20px_40px_rgba(59,54,52,0.08)]">
        {children}
      </div>
    </section>
  );
}
