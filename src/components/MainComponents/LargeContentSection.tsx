import type { ReactNode } from 'react'

interface LargeContentSectionProps {
  children: ReactNode
  className?: string
}

export default function LargeContentSection({
  children,
  className = '',
}: LargeContentSectionProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-1 px-5 text-center lg:px-40 ${className}`}
    >
      {children}
    </div>
  )
}
