import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="w-full flex flex-col items-center">
      <div className="w-full px-[1rem] sm:px-[4.5rem] flex flex-col items-center">
        <div className="w-full flex flex-col py-[3.5rem] max-w-[85.5rem]">
          <div className="footer-grid">
            <div className="footer-col-links">
              <Link href="/" className="footer-brand-text inline-block">
                Fancraftor
              </Link>
              <h3 className="mt-[0.75rem] sm:mt-[1.5rem]">
                <Link
                  className="footer-link text-[0.875rem] sm:text-[1rem] font-extrabold"
                  href="/terms-and-privacy"
                >
                  Terms &amp; Privacy
                </Link>
              </h3>
              <h3 className="mt-[0.5rem]">
                <Link
                  className="footer-link text-[0.875rem] sm:text-[1rem] font-extrabold"
                  href="/dmca-takedown"
                >
                  DMCA Takedown
                </Link>
              </h3>
            </div>
          </div>
          <div className="footer-end-text mt-[3rem] sm:mt-[4.5rem] text-[0.75rem] text-[0.875rem] flex flex-col sm:flex-row gap-1 sm:gap-0">
            <h6>© 2026 Fancraftor.</h6>
            <h6>All Rights Reserved.</h6>
          </div>
        </div>
      </div>
    </footer>
  );
}
