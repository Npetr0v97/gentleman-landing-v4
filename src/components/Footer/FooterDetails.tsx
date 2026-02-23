import Link from "next/link";

import { ExecuteLogo } from "@/components/Hero";
import { XTwitterIcon, TelegramIcon } from "@/components/icons/footer";

export default function FooterDetails() {
  return (
    <div className="relative border-t border-white/5 bg-bg-3 bg-footer-pattern bg-no-repeat bg-center bg-cover h-[200px]">
      <div className="relative px-4 md:px-8 py-9 md:py-[40px]">
        {/* Top section */}
        <div className="flex flex-row items-center justify-between gap-4 mb-3">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1.5">
            <ExecuteLogo className="scale-120" />
            <span className="font-display text-[32px] font-semibold uppercase tracking-tight text-typo-active">
              Execute
            </span>
          </Link>

          {/* Social buttons */}
          <div className="flex items-center gap-3">
            <Link
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-6 h-6 bg-indigo-600 hover:bg-indigo-700 rounded-md transition-colors"
              aria-label="X (Twitter)"
            >
              <XTwitterIcon />
            </Link>
            <Link
              href="https://telegram.org"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-6 h-6 bg-indigo-600 hover:bg-indigo-700 rounded-md transition-colors"
              aria-label="Telegram"
            >
              <TelegramIcon />
            </Link>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-stroke-main mb-3" />

        {/* Bottom section */}
        <div className="flex flex-row justify-between md:justify-end md:gap-8 items-center text-center md:text-left text-[12px] md:text-[16px]">
          {[
            { href: "/privacy", label: "Privacy Policy" },
            { href: "/terms", label: "Terms of Service" },
            { href: "/cookies", label: "Cookies Settings" },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-typo-kicker text-nowrap hover:text-white transition-colors"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
