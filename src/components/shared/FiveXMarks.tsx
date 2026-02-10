export default function FiveXMarks() {
  return (
    <div className="gap-0 hidden lg:flex">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7 7L21 21M21 7L7 21"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      ))}
    </div>
  );
}
