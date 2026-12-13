import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import { cn, focusRing } from './cn'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'soft'
export type ButtonSize = 'sm' | 'md' | 'lg'

const base =
  'relative inline-flex select-none items-center justify-center whitespace-nowrap font-semibold transition-[background-color,border-color,color,box-shadow,transform] duration-150 active:translate-y-px disabled:pointer-events-none disabled:opacity-45 ' +
  focusRing

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-brand text-white shadow-[0_1px_0_rgb(255_255_255/0.15)_inset,0_1px_2px_rgb(14_42_77/0.25)] hover:bg-brand-strong',
  secondary: 'border border-line-strong bg-surface text-ink shadow-[0_1px_2px_rgb(20_33_45/0.05)] hover:border-brand/40 hover:bg-surface-2',
  ghost: 'text-ink-soft hover:bg-ink/[0.06] hover:text-ink',
  danger: 'bg-danger text-white shadow-[0_1px_2px_rgb(120_20_10/0.25)] hover:bg-danger/90',
  soft: 'bg-brand-soft text-brand hover:bg-brand/15',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-8 gap-1.5 rounded-[8px] px-3 text-[13px] [&_svg]:size-4',
  md: 'h-10 gap-2 rounded-control px-4 text-sm [&_svg]:size-[18px]',
  lg: 'h-12 gap-2.5 rounded-[12px] px-6 text-[15px] [&_svg]:size-5',
}

/** Class string for anything that should look like a button (e.g. a router Link). */
export function buttonClass(variant: ButtonVariant = 'primary', size: ButtonSize = 'md', fullWidth = false, className?: string) {
  return cn(base, variants[variant], sizes[size], fullWidth && 'w-full', className)
}

interface CommonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  /** Icon before the label (e.g. <Play />). */
  icon?: ReactNode
  /** Icon after the label (e.g. <ArrowRight />). */
  iconRight?: ReactNode
  fullWidth?: boolean
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, CommonProps {
  /** Shows a spinner and disables the button. */
  loading?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', icon, iconRight, fullWidth, loading, className, children, disabled, type = 'button', ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonClass(variant, size, fullWidth, className)}
      {...rest}
    >
      {loading ? <Spinner /> : icon}
      {children}
      {iconRight}
    </button>
  )
})

export interface ButtonLinkProps extends Omit<LinkProps, 'className'>, CommonProps {
  className?: string
}

/** Router link styled as a button (hash routes: to="/chemistry"). */
export const ButtonLink = forwardRef<HTMLAnchorElement, ButtonLinkProps>(function ButtonLink(
  { variant = 'primary', size = 'md', icon, iconRight, fullWidth, className, children, ...rest },
  ref,
) {
  return (
    <Link ref={ref} className={buttonClass(variant, size, fullWidth, className)} {...rest}>
      {icon}
      {children}
      {iconRight}
    </Link>
  )
})

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Accessible name (also used as tooltip title). Required. */
  label: string
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  /** Toggle state → aria-pressed + highlighted look. */
  pressed?: boolean
}

const iconSizes: Record<ButtonSize, string> = {
  sm: 'size-8 rounded-[8px] [&_svg]:size-4',
  md: 'size-10 rounded-control [&_svg]:size-[18px]',
  lg: 'size-12 rounded-[12px] [&_svg]:size-5',
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, children, variant = 'ghost', size = 'md', pressed, className, type = 'button', title, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      title={title ?? label}
      aria-pressed={pressed}
      className={cn(
        base,
        variants[variant],
        iconSizes[size],
        pressed && variant === 'ghost' && 'bg-brand-soft text-brand hover:bg-brand-soft hover:text-brand',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
})

export function Spinner({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn('animate-spin', className)}>
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="3" opacity="0.25" />
      <path d="M21 12a9 9 0 0 0-9-9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}
