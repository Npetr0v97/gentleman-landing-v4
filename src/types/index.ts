import type { ReactNode } from 'react'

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
  children?: ReactNode
  title?: string
  subtitle?: string
  description?: string
  height?: CardHeight
  width?: CardWidth
  backgroundImage?: string
  className?: string
}
