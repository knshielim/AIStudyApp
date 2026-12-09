import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

/** Round checkbox with an animated, drawn checkmark. */
export const Checkbox = forwardRef<HTMLButtonElement, CheckboxPrimitive.CheckboxProps & { round?: boolean }>(
  ({ className, round = true, ...props }, ref) => (
    <CheckboxPrimitive.Root
      ref={ref}
      className={cn(
        'peer grid size-5 shrink-0 place-items-center border-2 border-border-strong bg-surface transition-all duration-fast hover:border-primary data-[state=checked]:border-primary data-[state=checked]:bg-primary',
        round ? 'rounded-full' : 'rounded-md',
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator forceMount className="data-[state=unchecked]:hidden">
        <svg viewBox="0 0 16 16" className="size-3.5 text-white" aria-hidden>
          <path
            d="M3.5 8.5l3 3 6-7"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.4}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-draw"
            style={{ strokeDasharray: 16, strokeDashoffset: 0 }}
          />
        </svg>
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  ),
);
Checkbox.displayName = 'Checkbox';
