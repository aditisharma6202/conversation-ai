'use client';

import React, { type ReactNode, useEffect, useRef, useState } from 'react';
import ChevronRightIcon from '@/components/icons/ChevronRightIcon';
import SheetToggleButton from '@/components/ui/SheetToggleButton';

export default function AnalystWorkspaceSheet({
  open,
  onOpenChange,
  children
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children?: ReactNode;
}) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const [isDesktop, setIsDesktop] = useState<boolean>(() => typeof window !== 'undefined' && window.innerWidth >= 1024);

  // update desktop/mobile flag on resize
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const m = window.matchMedia('(min-width:1024px)');
    const onChange = () => setIsDesktop(m.matches);
    onChange();
    m.addEventListener('change', onChange);
    return () => m.removeEventListener('change', onChange);
  }, []);

  // Lock body scroll only for mobile overlay
  useEffect(() => {
    if (!open || isDesktop) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      triggerRef.current?.focus();
    };
  }, [open, isDesktop]);

  // Escape closes
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onOpenChange]);

  return (
    <>
      {/* Desktop dock (fixed). The chevron handle is placed at the RIGHT edge of the side sheet
          using an absolutely positioned button inside the aside so it moves with the sheet. */}
      <div className="hidden lg:block bg-surface/80">
        <aside
          className={`fixed left-0 top-0 h-screen w-70 border-r border-border bg-text-primary rounded-r-4xl backdrop-blur transition-transform duration-200 ease-out z-50
            ${open ? 'translate-x-0' : '-translate-x-60 pr-7'}`}
        >
          <div className="relative h-full">
            {/* chevron handle positioned at the RIGHT edge of the side sheet */}
            <div className={`absolute top-1 z-50 ${open ? '-right-7' : '-right-13'} transition-all duration-200`}>
              <SheetToggleButton
                ref={triggerRef}
                icon={ChevronRightIcon}
                isOpen={open}
                onClick={() => onOpenChange(!open)}
                label={open ? 'Close workspace' : 'Open workspace'}
              />
            </div>

            <div className="h-full overflow-y-auto text-surface [&_p]:text-surface/85 [&_button]:border-transparent [&_button]:text-surface [&_button]:bg-surface/10 [&_button:hover]:border-transparent [&_button]:shadow-[0_8px_18px_rgba(0,0,0,0.28)]">
              {children}
            </div>
          </div>
        </aside>
      </div>

      {/* Mobile overlay + middle-edge handle (unchanged) */}
      <div
        className={`fixed inset-0 z-50 lg:hidden pointer-events-none ${open ? 'pointer-events-auto' : ''}`}
        aria-hidden={!open}
      >
        {/* backdrop */}
        <div
          className={`absolute inset-0 bg-black/40 transition-opacity duration-200 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
          onClick={() => onOpenChange(false)}
        />

        {/* panel */}
        <div
          role="dialog"
          aria-modal="true"
          className={`absolute left-0 top-0 h-screen w-[85vw] max-w-[320px] border-r border-border bg-text-primary shadow-[0_30px_60px_rgba(0,0,0,0.32)] transition-transform duration-200 ease-out z-50 ${open ? 'translate-x-0' : '-translate-x-full'
            }`}
        >
          <div className="flex items-center justify-between px-5 pb-2 pt-5">
            <p className="text-xs uppercase tracking-[0.25em] text-surface/80">Workspace</p>
            <div className="flex items-center gap-2">
              <button
                ref={closeBtnRef}
                onClick={() => onOpenChange(false)}
                className="rounded-full border border-transparent bg-surface/10 px-3 py-1 text-xs text-surface transition hover:border-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                type="button"
                aria-label="Close workspace"
              >
                {/* X icon */}
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M6 18L18 6" />
                </svg>
              </button>
            </div>
          </div>

          <div className="h-[calc(100vh-52px)] overflow-y-auto px-5 pb-6 text-surface [&_p]:text-surface/85 [&_button]:border-transparent [&_button]:text-surface [&_button]:bg-surface/10 [&_button:hover]:border-transparent [&_button]:shadow-[0_8px_18px_rgba(0,0,0,0.28)]">
            {children}
          </div>
        </div>


      </div>
    </>
  );
}
