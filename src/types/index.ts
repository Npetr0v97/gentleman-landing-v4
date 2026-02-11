export type Corner = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'

export enum CornerDecorationColorVariant {
  DEFAULT = 'DEFAULT',
  SPECIAL = 'SPECIAL',
}

export enum CornerDecorationSize {
  SM = 'SM',
  LG = 'LG',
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
  colorVariant?: CornerDecorationColorVariant
  size?: CornerDecorationSize
  bold?: boolean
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

export interface ChatMessage {
  text: string
  time: string
  isOwn: boolean
}

export interface Chat {
  name: string
  avatar: string
  isVerified: boolean
  notSeenMessages: number
  activityText: string
  messages: ChatMessage[]
}

export enum TitleStateType {
  BASIC,
  GLITCHED,
}

export enum GlitchVariant {
  DEFAULT,
  RED_ONLY,
  BLUE_ONLY,
}

export type TitleState =
  | {
      type: TitleStateType.BASIC
      highlightString?: string
      additionalString?: string
    }
  | {
      type: TitleStateType.GLITCHED
      text: string
      variant?: GlitchVariant
    }

export enum CTATextVariant {
  ACTIVE,
  SEC,
  SPECIAL,
}

export type CTAButtonState =
  | {
      type: TitleStateType.BASIC
      text: string
      variant?: CTATextVariant
    }
  | {
      type: TitleStateType.GLITCHED
      text: string
    }
