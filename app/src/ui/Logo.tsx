import { EmblemMark } from '../assets/art'
import zehnupLogo from '../assets/zehnup-logo.png'
import { cn } from './cn'

export interface LogoProps {
  /** Emblem height in px, or a preset (sm 28, md 36, lg 52, xl 72). Wordmark scales with it. */
  size?: number | 'sm' | 'md' | 'lg' | 'xl'
  /** 'full' = emblem + wordmark, 'mark' = emblem only. */
  variant?: 'full' | 'mark'
  /** 'light' for dark backgrounds. */
  tone?: 'default' | 'light'
  className?: string
  /** Accessible name; defaults to "ZehnUp". */
  title?: string
}

const presets = { sm: 28, md: 36, lg: 52, xl: 72 } as const

/** ZehnUp logo: 8-point girih star with a flask + “ZehnUp” wordmark. */
export function Logo({ size = 'md', variant = 'full', tone = 'default', className, title = 'ZehnUp' }: LogoProps) {
  const px = typeof size === 'number' ? size : presets[size]
  if (variant === 'full') {
    // Uploaded ZehnUp wordmark (761×323). Light tone turns it white for dark backgrounds.
    return (
      <img
        src={zehnupLogo}
        alt={title}
        draggable={false}
        className={cn('inline-block select-none shrink-0', tone === 'light' && 'brightness-0 invert', className)}
        style={{ height: px * 1.5, width: 'auto' }}
      />
    )
  }
  return (
    <span role="img" aria-label={title} className={cn('inline-flex select-none items-center', className)} style={{ gap: px * 0.28 }}>
      <EmblemMark light={tone === 'light'} style={{ width: px, height: px }} className="shrink-0 drop-shadow-[0_1px_1px_rgb(14_42_77/0.15)]" />
    </span>
  )
}
