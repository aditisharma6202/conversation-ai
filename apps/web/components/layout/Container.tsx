import type { ReactNode } from 'react';

export default function Container({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 pb-16 pt-10 sm:px-8">
      {children}
    </main>
  );
}
