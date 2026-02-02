import { CARD_HEIGHT_CLASSES, CARD_WIDTH_CLASSES } from '@/constants'
import type { CardProps } from '@/types'

export default function Card({
  children,
  title,
  subtitle,
  description,
  height,
  width,
  backgroundImage,
  className = '',
}: CardProps) {
  const heightClass = height ? CARD_HEIGHT_CLASSES[height] : ''
  const widthClass = width ? CARD_WIDTH_CLASSES[width] : ''

  return (
    <div
      className={`overflow-hidden rounded-[10px] border-2 border-section-fill-1 bg-black bg-cover bg-center bg-no-repeat ${heightClass} ${widthClass} ${className}`}
      style={backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : undefined}
    >
      {children ?? (
        <>
          {title && (
            <div className="px-5 pt-10">
              <h3 className="font-fyodor text-[32px] leading-normal tracking-tight text-typo-active">
                {title}
              </h3>
            </div>
          )}
          <div className="mt-auto bg-gradient-to-b from-transparent to-black px-5 py-10">
            {subtitle && (
              <p className="text-2xl tracking-tight text-typo-sec">{subtitle}</p>
            )}
            {description && (
              <p className="mt-3 text-base tracking-tight text-typo-kicker">
                {description}
              </p>
            )}
          </div>
        </>
      )}
    </div>
  )
}
