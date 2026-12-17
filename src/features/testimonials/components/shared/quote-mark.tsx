type QuoteMarkProps = {
  className?: string;
};

export function QuoteMark({ className }: QuoteMarkProps) {
  return (
    <svg aria-hidden viewBox="0 0 36 28" className={className}>
      <path d="M0 16C0 7 5 1 14 0v5c-4 1-6 4-6 7h6v16H0zM21 16c0-9 5-15 14-16v5c-4 1-6 4-6 7h6v16H21z" />
    </svg>
  );
}
