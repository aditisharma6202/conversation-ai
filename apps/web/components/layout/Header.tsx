import Link from 'next/link';

export default function Header() {
  return (
    <header className="border-b border-border/70 bg-surface/70 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
            CA
          </div>
          <div>
            <p className="text-lg font-semibold text-text-primary">Conversation AI</p>
            <p className="text-xs text-text-muted">Conversation analysis workspace</p>
          </div>
        </div>
        <nav className="flex items-center gap-4 text-sm text-text-secondary">
          <Link href="/" className="transition hover:text-text-primary">
            Upload
          </Link>
          <Link href="/results/sample/transcript" className="transition hover:text-text-primary">
            Sample results
          </Link>
        </nav>
      </div>
    </header>
  );
}
