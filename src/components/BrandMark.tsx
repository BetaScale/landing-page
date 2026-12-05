import Link from "next/link";

interface BrandMarkProps {
  size?: number;
  className?: string;
  wordmarkClassName?: string;
}

export function BrandMark({
  size = 28,
  className = "",
  wordmarkClassName = "text-[15px]",
}: BrandMarkProps) {
  return (
    <Link
      href="/"
      aria-label="BetaScale home"
      className={`inline-flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7772E8] rounded-sm ${className}`}
    >
      <img
        src="/logo.svg"
        alt="BetaScale emblem"
        width={size}
        height={size}
        className="rounded-md border border-[#24262A] shrink-0 transition-transform duration-300 group-hover:border-[#3A3E45]"
      />
      <span
        className={`font-semibold tracking-[-0.02em] text-[#F7F8F8] ${wordmarkClassName}`}
      >
        BetaScale
      </span>
    </Link>
  );
}
