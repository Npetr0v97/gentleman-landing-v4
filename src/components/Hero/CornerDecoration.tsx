export function CornerDecoration({ className }: { className?: string }) {
  return (
    <svg
      width="18"
      height="14"
      viewBox="0 0 18 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M0 14V1.5C0 0.671573 0.671573 0 1.5 0H3V1H1.5C1.22386 1 1 1.22386 1 1.5V14H0Z"
        className="fill-indigo-600"
      />
      <path
        d="M18 14V1.5C18 0.671573 17.3284 0 16.5 0H15V1H16.5C16.7761 1 17 1.22386 17 1.5V14H18Z"
        className="fill-indigo-600"
      />
    </svg>
  )
}
