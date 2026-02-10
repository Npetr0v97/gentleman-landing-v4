function StarDecor() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M14 0L16.5 11.5L28 14L16.5 16.5L14 28L11.5 16.5L0 14L11.5 11.5L14 0Z"
        fill="white"
      />
    </svg>
  );
}

export default function QnASection() {
  return (
    <div className="flex items-center justify-between px-5 lg:px-[60px]">
      <h2 className="font-fyodor text-[32px] md:text-[64px] leading-normal tracking-[-0.32px] text-white">
        Questions Answered
      </h2>
      <div className="hidden md:flex items-center gap-0">
        {Array.from({ length: 5 }).map((_, i) => (
          <StarDecor key={i} />
        ))}
      </div>
    </div>
  );
}
