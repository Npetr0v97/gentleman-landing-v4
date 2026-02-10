import Image from "next/image";

interface AnimatedExeDecorProps {
  className?: string;
}

export default function AnimatedExeDecor({ className }: AnimatedExeDecorProps) {
  return (
    <Image
      src="/globe.svg"
      alt=""
      width={70}
      height={70}
      className={`shrink-0 ${className ?? ""}`}
    />
  );
}
