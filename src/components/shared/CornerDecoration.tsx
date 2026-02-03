import {
  CORNER_BORDER_BOLD_CLASSES,
  CORNER_BORDER_CLASSES,
  CORNER_DECORATION_COLOR_CLASSES,
  CORNER_DECORATION_SIZE_CLASSES,
  CORNER_POSITION_CLASSES,
  CORNERS,
} from '@/constants'
import type { CornerDecorationProps } from '@/types'
import { CornerDecorationColorVariant, CornerDecorationSize } from '@/types'

export default function CornerDecoration({
  colorVariant = CornerDecorationColorVariant.DEFAULT,
  size = CornerDecorationSize.SM,
  bold = false,
  className = '',
}: CornerDecorationProps) {
  const borderClasses = bold ? CORNER_BORDER_BOLD_CLASSES : CORNER_BORDER_CLASSES

  return (
    <>
      {CORNERS.map((corner) => (
        <div
          key={corner}
          className={`absolute ${CORNER_DECORATION_SIZE_CLASSES[size]} ${CORNER_DECORATION_COLOR_CLASSES[colorVariant]} ${CORNER_POSITION_CLASSES[corner]} ${borderClasses[corner]} ${className}`}
          aria-hidden="true"
        />
      ))}
    </>
  )
}
