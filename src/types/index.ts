export type Corner = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'

export enum CornerDecorationVariant {
  DEFAULT = 'DEFAULT',
  SPECIAL = 'SPECIAL',
}

export enum CardHeight {
  TALL = 'TALL',
  SHORT = 'SHORT',
}

export enum CardWidth {
  NARROW = 'NARROW',
  WIDE = 'WIDE',
}

export interface CornerDecorationProps {
  corner: Corner
  variant?: CornerDecorationVariant
  className?: string
}

export interface CardProps {
  title?: string
  subtitle?: string
  description?: string
  height?: CardHeight
  width?: CardWidth
  backgroundImage?: string
}

export interface BrandItem {
  label: string
  icon: string
}
