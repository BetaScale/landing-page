import { BrandMark } from "./BrandMark";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-12 bg-[#08090A]">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex flex-col gap-2.5">
            <BrandMark size={24} />
            <p className="text-[13.5px] text-[#737984]">
              Research-driven engineering for long-term software products.
            </p>
          </div>

          <div className="flex items-center gap-6 text-[13.5px] text-[#A0A5AE]">
            <a
              href="https://github.com/betascale"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F7F8F8] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7772E8] rounded-sm"
            >
              GitHub
            </a>
            <a
              href="mailto:contact@betascale.org"
              className="hover:text-[#F7F8F8] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7772E8] rounded-sm"
            >
              Contact
            </a>
            <span className="font-mono text-[12px] text-[#737984]">
              &copy; {year} BetaScale
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
