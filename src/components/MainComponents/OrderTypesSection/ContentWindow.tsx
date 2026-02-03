import type { ReactNode } from 'react'

import { CornerDecoration } from '@/components/shared'
import { CornerDecorationVariant } from '@/types'

interface ContentWindowProps {
  children?: ReactNode
  backgroundImage?: string
}

export default function ContentWindow({ children, backgroundImage }: ContentWindowProps) {
  return (
    <div className="relative flex h-[660px] items-center justify-center">
      <CornerDecoration corner="top-left" variant={CornerDecorationVariant.SPECIAL} />
      <CornerDecoration corner="top-right" variant={CornerDecorationVariant.SPECIAL} />
      <CornerDecoration corner="bottom-left" variant={CornerDecorationVariant.SPECIAL} />
      <CornerDecoration corner="bottom-right" variant={CornerDecorationVariant.SPECIAL} />

      <div
        className="h-[620px] w-full px-5"
        style={backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : undefined}
      >
        {children}
      </div>
    </div>
  )
}
