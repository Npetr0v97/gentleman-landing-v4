import Link from 'next/link'

import { ExecuteLogo } from './ExecuteLogo'

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 backdrop-blur-sm bg-dark-blur/20 md:px-16">
      {/* Empty left section to balance layout */}
      <div className="flex-1" />

      {/* Centered Logo */}
      <Link
        href="/"
        className="flex items-center gap-1.5 transition-opacity hover:opacity-80"
      >
        <ExecuteLogo />
        <span className="text-4xl font-bold uppercase tracking-tight text-typo-active">
          Execute
        </span>
      </Link>

      {/* Right Navigation */}
      <nav className="flex flex-1 items-center justify-end gap-3">
        <Link
          href="/login"
          className="rounded-[5px] px-4 py-3 text-base font-medium text-typo-active transition-colors hover:bg-typo-active/10"
        >
          Log In
        </Link>
        <Link
          href="/signup"
          className="rounded-[5px] bg-special-btn-dark px-4 py-3 text-base font-medium text-typo-active transition-colors hover:bg-special-btn-mid"
        >
          Sign Up
        </Link>
      </nav>
    </header>
  )
}
