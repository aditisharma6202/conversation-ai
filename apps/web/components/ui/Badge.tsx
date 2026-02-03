import type { ReactNode } from 'react';

export default function Badge({
  children,
  tone = 'neutral'
}: {
  children: ReactNode;
  tone?: 'neutral' | 'positive' | 'tense';
}) {
  const toneClasses = {
    neutral: 'bg-neutral/45 text-text-secondary',
    positive: 'bg-positive/55 text-text-secondary',
    tense: 'bg-tense/40 text-text-secondary'
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${toneClasses[tone]}`}
    >
      {children}
    </span>
  );
}
