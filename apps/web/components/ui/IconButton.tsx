import { forwardRef } from 'react';

const IconButton = forwardRef<HTMLButtonElement, {
  icon: React.ComponentType<{ className?: string }>;
  label?: string;
  onClick?: () => void;
  className?: string;
  areaLabel: string;
}>(({ icon: Icon, label, onClick, className, areaLabel }, ref) => {
  return (
    <button
      ref={ref}
      className={
        className ??
        'inline-flex items-center cursor-pointer gap-2 rounded-full border border-border bg-elevated px-4 py-2 text-sm text-text-secondary transition hover:border-text-muted'
      }
      type="button"
      onClick={onClick}
      aria-label={areaLabel}
    >
      <Icon className="h-4 w-4" />
      {label && <span className="sr-only sm:not-sr-only">{label}</span>}
    </button>
  );
});

IconButton.displayName = 'IconButton';

export default IconButton;
