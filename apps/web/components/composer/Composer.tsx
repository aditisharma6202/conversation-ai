'use client';

import { useRef } from 'react';

export default function Composer() {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const handleInput = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 240)}px`;
  };

  return (

    <div className="m-4">
      <div className="rounded-3xl border border-border bg-surface p-2 shadow-[0_12px_30px_rgba(36,32,29,0.08)]">
        <div className="flex items-end gap-2">
          {/* Attach */}
          <label className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-2xl border border-border bg-elevated text-text-secondary transition hover:border-text-muted focus-within:ring-2 focus-within:ring-focus">
            <input className="hidden" type="file" />
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M12 5v14m7-7H5" />
            </svg>
          </label>

          {/* Textarea */}
          <div className="flex-1">
            <textarea
              ref={textareaRef}
              onInput={handleInput}
              rows={1}
              className="max-h-40 w-full resize-none bg-transparent px-2 py-2 text-sm text-text-primary placeholder:text-text-placeholder focus-visible:outline-none"
              placeholder="Summarize the call, highlight moments of tension, and list coaching suggestions."
            />

          </div>

          {/* Send */}
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-white transition hover:bg-primary-hover active:bg-primary-pressed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus disabled:opacity-40"
            aria-label="Submit prompt"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M12 5l6 6M12 5l-6 6M12 5v14" />
            </svg>
          </button>
        </div>
      </div>
    </div>








  );
}
