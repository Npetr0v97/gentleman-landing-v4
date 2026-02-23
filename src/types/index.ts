export type Corner = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'

export enum CornerDecorationColorVariant {
  DEFAULT = 'DEFAULT',
  SPECIAL = 'SPECIAL',
}

export enum CornerDecorationSize {
  SM = 'SM',
  LG = 'LG',
}



export interface CornerDecorationProps {
  colorVariant?: CornerDecorationColorVariant
  size?: CornerDecorationSize
  bold?: boolean
  className?: string
}

export interface CardBackgroundOffset {
  base?: number
  md?: number
  lg?: number
}

export interface CardBackgroundClassName {
  base?: string
  md?: string   // include the prefix, e.g. "md:scale-90"
  lg?: string   // include the prefix, e.g. "lg:scale-100"
}

export interface CardBackground {
  src: string
  imageOffset?: number | CardBackgroundOffset
  imageClassName?: string | CardBackgroundClassName  // string or per-breakpoint (prefix included in value)
  containerClassName?: string
}

export interface CardProps {
  title?: React.ReactNode
  description?: React.ReactNode
  backgroundImage?: CardBackground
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
