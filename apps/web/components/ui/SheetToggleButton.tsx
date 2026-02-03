import { forwardRef, type ComponentType } from 'react';

const SheetToggleButton = forwardRef<HTMLButtonElement, {
  icon: ComponentType<{ className?: string }>;
  isOpen: boolean;
  onClick: () => void;
  label: string;
}>(({ icon: Icon, isOpen, onClick, label }, ref) => {
  return (
    <button
      ref={ref}
      aria-expanded={isOpen}
      onClick={onClick}
      className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-surface/95 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
      type="button"
      aria-label={label}
    >
      <Icon
        className={`h-5 w-5 transform transition-transform duration-200 ${
          isOpen ? 'rotate-180' : 'rotate-0'
        }`}
      />
    </button>
  );
});

SheetToggleButton.displayName = 'SheetToggleButton';

export default SheetToggleButton;
