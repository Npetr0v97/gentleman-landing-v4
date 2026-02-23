import { CornerDecoration } from "@/components/shared";
import { CornerDecorationColorVariant } from "@/types";

export const TABS = [
  "PRO Order Types",
  "Granular Trading",
  "Token Discovery",
  "Tracking",
  "Copy Trading",
  "Analytics",
] as const;

export type Tab = (typeof TABS)[number];

interface TabButtonProps {
  label: Tab;
  isSelected: boolean;
  onClick: () => void;
}

function TabButton({ label, isSelected, onClick }: TabButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative cursor-pointer px-5 py-3 text-sm font-[16px] font-semibold tracking-tight transition-colors ${
        isSelected
          ? "text-typo-active bg-section-fill-2"
          : "text-typo-sec hover:text-typo-active"
      }`}
    >
      {isSelected ? (
        <CornerDecoration colorVariant={CornerDecorationColorVariant.SPECIAL} />
      ) : (
        <span className="opacity-0 transition-opacity group-hover:opacity-100">
          <CornerDecoration
            colorVariant={CornerDecorationColorVariant.DEFAULT}
          />
        </span>
      )}
      {label}
    </button>
  );
}

interface NavigationProps {
  selectedTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export default function Navigation({
  selectedTab,
  onTabChange,
}: NavigationProps) {
  return (
    <nav className="flex flex-wrap items-center justify-start gap-1">
      {TABS.map((tab) => (
        <TabButton
          key={tab}
          label={tab}
          isSelected={selectedTab === tab}
          onClick={() => onTabChange(tab)}
        />
      ))}
    </nav>
  );
}
