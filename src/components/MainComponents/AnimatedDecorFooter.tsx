import Image from "next/image";
export default function AnimatedDecorFooter() {
  return (
    <footer className="flex h-20 w-full items-end justify-between px-[40px] lg:px-[100px]">
      <Image
        src="/globe.svg"
        alt=""
        width={70}
        height={70}
        className="shrink-0"
      />
    </footer>
  );
}
