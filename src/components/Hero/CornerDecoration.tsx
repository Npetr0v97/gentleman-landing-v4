import { CORNER_BORDER_CLASSES, CORNER_POSITION_CLASSES } from '@/constants'
import type { CornerDecorationProps } from '@/types'

export default function CornerDecoration({
  corner,
  className = '',
}: CornerDecorationProps) {
  return (
    <div
      className={`absolute h-3 w-4 border-indigo-600 ${CORNER_POSITION_CLASSES[corner]} ${CORNER_BORDER_CLASSES[corner]} ${className}`}
      aria-hidden="true"
    />
  )
}
