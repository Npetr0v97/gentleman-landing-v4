import type { Corner } from '@/types'

export const CORNER_POSITION_CLASSES: Record<Corner, string> = {
  'top-left': 'top-0 left-0',
  'top-right': 'top-0 right-0',
  'bottom-left': 'bottom-0 left-0',
  'bottom-right': 'bottom-0 right-0',
}

export const CORNER_BORDER_CLASSES: Record<Corner, string> = {
  'top-left': 'border-t border-l',
  'top-right': 'border-t border-r',
  'bottom-left': 'border-b border-l',
  'bottom-right': 'border-b border-r',
}
