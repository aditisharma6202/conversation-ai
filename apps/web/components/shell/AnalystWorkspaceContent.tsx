import type { HistoryItem } from '@/types/analyst-workspace';

export default function AnalystWorkspaceContent({
  historyItems
}: {
  historyItems: HistoryItem[];
}) {
  return (
    <div className="px-5 py-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-text-muted">Conversation AI</p>
          <p className="text-lg font-semibold text-text-primary">Analyst Workspace</p>
        </div>
        <span className="rounded-full bg-neutral/40 px-3 py-1 text-xs text-text-secondary">
          Beta
        </span>
      </div>
      <button
        className="mt-6 w-full rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary-hover active:bg-primary-pressed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        type="button"
      >
        New analysis
      </button>
      <div className="mt-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">
          History
        </p>
        <div className="mt-4 space-y-2">
          {historyItems.map((item) => (
            <button
              key={item.title}
              type="button"
              className={`w-full rounded-2xl border px-4 py-3 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${item.active
                ? 'border-border bg-elevated text-text-primary shadow-[0_10px_25px_rgba(59,54,52,0.08)]'
                : 'border-transparent text-text-secondary hover:border-border hover:bg-elevated/70'
                }`}
            >
              <p className="text-sm font-semibold">{item.title}</p>
              <p className="text-xs text-text-muted">{item.subtitle}</p>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}
