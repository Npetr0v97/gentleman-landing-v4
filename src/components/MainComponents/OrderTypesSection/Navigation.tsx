'use client'

import { useState } from 'react'

const TABS = [
  'PRO Order Types',
  'Granular Trading',
  'Token Discovery',
  'Tracking',
  'Copy Trading',
  'Analytics',
] as const

type Tab = (typeof TABS)[number]

interface TabButtonProps {
  label: Tab
  isSelected: boolean
  onClick: () => void
}

function TabButton({ label, isSelected, onClick }: TabButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative px-4 py-3 text-sm font-medium tracking-tight transition-colors"
    >
      {/* Top decoration line */}
      <div
        className={`absolute left-0 right-0 top-0 h-0.5 transition-opacity ${
          isSelected
            ? 'bg-gradient-to-r from-special-btn-light to-special-btn-mid opacity-100'
            : 'bg-active-stroke-1 opacity-0 group-hover:opacity-100'
        }`}
        aria-hidden="true"
      />

      <span
        className={`${
          isSelected ? 'text-typo-active' : 'text-typo-sec group-hover:text-typo-active'
        }`}
      >
        {label}
      </span>
    </button>
  )
}

export default function Navigation() {
  const [selectedTab, setSelectedTab] = useState<Tab>('PRO Order Types')

  return (
    <nav className="flex flex-wrap items-center justify-center gap-1">
      {TABS.map((tab) => (
        <TabButton
          key={tab}
          label={tab}
          isSelected={selectedTab === tab}
          onClick={() => setSelectedTab(tab)}
        />
      ))}
    </nav>
  )
}
