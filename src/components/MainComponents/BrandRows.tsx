import { BRAND_ITEMS } from '@/constants'

import BrandButton from './BrandButton'

export default function BrandRows() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 px-5 pt-[60px] pb-[120px] lg:px-16">
      {BRAND_ITEMS.map((item) => (
        <BrandButton key={item.label} label={item.label} icon={item.icon} />
      ))}
    </div>
  )
}
