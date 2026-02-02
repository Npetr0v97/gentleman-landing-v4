export type Corner = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'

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
