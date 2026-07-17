type ArrowProps = {
  className?: string;
};

export function Arrow({ className = "" }: ArrowProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M5 19 19 5M8 5h11v11" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
