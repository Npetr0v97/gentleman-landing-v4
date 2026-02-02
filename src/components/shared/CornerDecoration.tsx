import {
  CORNER_BORDER_CLASSES,
  CORNER_DECORATION_COLOR_CLASSES,
  CORNER_POSITION_CLASSES,
} from '@/constants'
import type { CornerDecorationProps } from '@/types'
import { CornerDecorationVariant } from '@/types'

export default function CornerDecoration({
  corner,
  variant = CornerDecorationVariant.DEFAULT,
  className = '',
}: CornerDecorationProps) {
  return (
    <div
      className={`absolute h-3 w-4 ${CORNER_DECORATION_COLOR_CLASSES[variant]} ${CORNER_POSITION_CLASSES[corner]} ${CORNER_BORDER_CLASSES[corner]} ${className}`}
      aria-hidden="true"
    />
  )
}
