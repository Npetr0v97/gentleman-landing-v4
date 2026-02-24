import Link from "next/link";

import ExecuteLogo from "./ExecuteLogo";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-5 py-1.5 backdrop-blur-sm bg-dark-blur/20 lg:px-16 lg:py-6">
      {/* Empty left section to balance layout - hidden on small */}
      <div className="hidden flex-1 lg:block" />

      {/* Centered Logo */}
      <Link href="/" className="flex items-center gap-1.5">
        <ExecuteLogo />
        <span className="font-display text-2xl font-semibold uppercase tracking-tight text-typo-active lg:text-4xl">
          Execute
        </span>
      </Link>

      {/* Right Navigation */}
      <nav className="flex items-center gap-3 lg:flex-1 lg:justify-end">
        <Link
          href="/login"
          className="flex w-[68px] items-center justify-center rounded-[5px] py-3 text-sm font-semibold text-typo-active transition-colors hover:bg-typo-active/10 lg:w-[83px] lg:text-base"
        >
          Log In
        </Link>
        <Link
          href="/signup"
          className="flex w-[85px] items-center justify-center rounded-[5px] bg-special-btn-dark py-3 text-sm font-semibold text-typo-active transition-colors hover:bg-special-btn-mid lg:w-[102px] lg:text-base"
        >
          Sign Up
        </Link>
      </nav>
    </header>
  );
}
