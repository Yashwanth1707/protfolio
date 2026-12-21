import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-full text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]',
  {
    variants: {
      variant: {
        default:
          'gloss-sheen bg-gradient-to-b from-[#38BDF8] via-[#0284C7] to-[#0369A1] text-white hover:from-[#7DD3FC] hover:via-[#0EA5E9] hover:to-[#0284C7]',
        secondary:
          'glass-surface text-secondary-foreground border border-white/15 hover:border-sky-300/40 hover:text-white',
        outline:
          'border border-white/18 bg-white/[0.04] backdrop-blur-md text-foreground shadow-[inset_0_1px_0_rgba(224,242,254,0.22)] hover:bg-white/[0.09] hover:border-sky-400/50',
        ghost:
          'bg-transparent text-muted-foreground hover:bg-white/[0.07] hover:text-foreground',
        link:
          'rounded-sm text-foreground underline-offset-4 hover:underline hover:text-sky-300 px-0',
      },
      size: {
        default: 'h-10 px-5 py-2',
        sm: 'h-8 px-3.5 text-xs',
        lg: 'h-12 px-7 text-sm',
        icon: 'h-10 w-10 rounded-lg',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

const Button = React.forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
