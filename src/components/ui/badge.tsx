import type { ComponentProps } from 'react';
import { cn } from '../../lib/utils';

interface BadgeProps extends ComponentProps<'span'> {
  variant?: 'outline';
}

export function Badge({ className, variant = 'outline', ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      data-variant={variant}
      className={cn(
        'inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 transition-colors text-foreground',
        className,
      )}
      {...props}
    />
  );
}
