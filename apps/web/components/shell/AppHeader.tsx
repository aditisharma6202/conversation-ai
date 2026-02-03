import IconButton from '@/components/ui/IconButton';
import DownloadIcon from '@/components/icons/DownloadIcon';
import PaperPlaneIcon from '@/components/icons/PaperPlaneIcon';
import MenuIcon from '@/components/icons/MenuIcon';

type AppHeaderProps = {
  setTrigger: (el: HTMLButtonElement | null) => void;
  onOpenSidebar: () => void;
};

export default function AppHeader({ setTrigger, onOpenSidebar }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-4 border-b border-border bg-surface/90 px-6 py-2 backdrop-blur">
      <div className="flex items-center gap-3">
        <IconButton
          ref={setTrigger}
          icon={MenuIcon}
          areaLabel="Open Analyst Workspace"
          onClick={onOpenSidebar}
          className="rounded-full border border-border bg-elevated p-2 text-text-secondary transition hover:border-text-muted lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 text-sm text-text-secondary">
        <IconButton areaLabel="Export notes" icon={DownloadIcon} />
        <IconButton areaLabel="Share" icon={PaperPlaneIcon} />
      </div>
    </header>
  );
}
