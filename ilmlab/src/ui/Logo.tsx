import ilmlabLogo from '../assets/ilmlab-logo.webp'
import { cn } from './cn'

export interface LogoProps {
  /** Logo height in px, or a preset (sm 28, md 36, lg 52, xl 72). */
  size?: number | 'sm' | 'md' | 'lg' | 'xl'
  variant?: 'full' | 'mark'
  tone?: 'default' | 'light'
  className?: string
  title?: string
}

const sizes = { sm: 28, md: 36, lg: 52, xl: 72 } as const
const imageWidth = 1448
// Coordinates in the supplied artwork. The letter A doubles as a flask emblem.
const crops = {
  full: { left: 96, top: 384, width: 1266, height: 322 },
  mark: { left: 844, top: 397, width: 308, height: 308 },
} as const

export function Logo({ size = 'md', variant = 'full', tone = 'default', className, title = 'IlmLab.uz' }: LogoProps) {
  const height = typeof size === 'number' ? size : sizes[size]
  const crop = crops[variant]
  const scale = height / crop.height

  return (
    <span
      className={cn('relative inline-block shrink-0 select-none overflow-hidden align-middle', className)}
      style={{
        width: crop.width * scale,
        height,
        clipPath: variant === 'mark'
          ? 'polygon(0 100%, 31% 17%, 31% 0, 69% 0, 69% 17%, 100% 100%)'
          : undefined,
      }}
    >
      <img
        src={ilmlabLogo}
        alt={title}
        draggable={false}
        className={cn('absolute h-auto max-w-none', tone === 'light' ? 'invert' : 'mix-blend-multiply')}
        style={{ width: imageWidth * scale, left: -crop.left * scale, top: -crop.top * scale }}
      />
    </span>
  )
}
