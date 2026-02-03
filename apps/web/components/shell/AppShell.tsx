'use client';

import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import AnalystWorkspaceContent from '@/components/shell/AnalystWorkspaceContent';
import type { HistoryItem } from '@/types/analyst-workspace';
import AnalystWorkspaceSheet from '@/components/shell/AnalystWorkspaceSheet';
import IconButton from '@/components/ui/IconButton';
import DownloadIcon from '@/components/icons/DownloadIcon';
import PaperPlaneIcon from '@/components/icons/PaperPlaneIcon';
import MenuIcon from '@/components/icons/MenuIcon';

const historyItems: HistoryItem[] = [
  { title: 'Support escalation review', subtitle: 'Uploaded 1h ago', active: true },
  { title: 'Onboarding coaching', subtitle: 'Yesterday • Done', active: false },
  { title: 'Renewal negotiation', subtitle: 'Jan 29 • Done', active: false },
  { title: 'Sales discovery call', subtitle: 'Jan 27 • Done', active: false }
];

export default function AppShell({ children, composer }: { children: ReactNode; composer: ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (wasOpenRef.current && !isSidebarOpen) {
      lastTriggerRef.current?.focus();
    }
    wasOpenRef.current = isSidebarOpen;
  }, [isSidebarOpen]);

  const setTrigger = (el: HTMLButtonElement | null) => {
    lastTriggerRef.current = el;
  };


  const mainWrapperClass = `transition-all duration-200 ease-out ${isSidebarOpen ? 'lg:pl-[280px]' : 'lg:pl-0'}`;

  return (
    <div className="min-h-screen">
      {/* sheet / dock component */}
      <AnalystWorkspaceSheet open={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
        <AnalystWorkspaceContent historyItems={historyItems} />
      </AnalystWorkspaceSheet>

      {/* Main area — padding changes depending on sheet open state */}
      <div className={mainWrapperClass}>
        <div className="h-screen overflow-y-auto">
          <div className="flex min-h-screen flex-col">
            <header className="flex flex-wrap items-center justify-between gap-4  py-2 ">
              <div className="flex items-center gap-3">
                <IconButton
                  ref={setTrigger}
                  icon={MenuIcon}
                  areaLabel="Open Analyst Workspace"
                  onClick={() => setIsSidebarOpen(true)}
                  className="rounded-full border border-border bg-elevated p-2 text-text-secondary transition hover:border-text-muted lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 text-sm text-text-secondary">
                <IconButton areaLabel="Export notes" icon={DownloadIcon} />
                <IconButton areaLabel="Share" icon={PaperPlaneIcon} />
              </div>
            </header>

            <main className="flex-1 px-6 pb-8 pt-6">
              <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">{children}</div>
            </main>


            <div className="mx-auto w-full max-w-4xl sticky bottom-0">{composer}</div>

          </div>
        </div>
      </div>
    </div>
  );
}
