import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex h-[22px] items-center rounded-[3px] px-2 font-mono text-[0.68rem] font-semibold tracking-[0.06em] whitespace-nowrap',
  {
    variants: {
      variant: {
        info: 'bg-info/12 text-info',
        warning: 'bg-primary/12 text-primary',
        success: 'bg-success/12 text-success',
        destructive: 'bg-destructive/12 text-destructive',
        muted: 'bg-muted/12 text-muted',
      },
    },
    defaultVariants: { variant: 'muted' },
  },
)

export function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<'span'> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}
