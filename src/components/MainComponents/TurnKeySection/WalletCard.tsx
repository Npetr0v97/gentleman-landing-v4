interface WalletCardProps {
  emoji: string;
  name: string;
}

export default function WalletCard({ emoji, name }: WalletCardProps) {
  return (
    <div className="flex h-[80px] w-[188px] items-center justify-center gap-1 rounded-[20px] bg-[linear-gradient(90deg,rgba(151,168,255,0.1)_0%,rgba(151,168,255,0.1)_100%),linear-gradient(90deg,rgb(32,32,58)_0%,rgb(32,32,58)_100%)] shadow-[0px_4px_12px_0px_rgba(0,0,0,0.5)]">
      <span className="text-[14px]">{emoji}</span>
      <span className="text-[20px] font-semibold text-typo-active">{name}</span>
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_-3px_4px_0px_rgba(0,0,0,0.25),inset_0px_4px_4px_0px_rgba(99,120,255,0.25)]" />
    </div>
  );
}
