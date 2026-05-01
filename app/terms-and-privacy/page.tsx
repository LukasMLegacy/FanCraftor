import type { Metadata } from "next";
import { TermsBody } from "@/components/TermsBody";

export const metadata: Metadata = {
  title: "Terms & Privacy",
  description: "Legal information for Fancraftor visitors.",
  alternates: { canonical: "https://fancraftor.com/terms-and-privacy" },
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
};

export default function TermsPage() {
  return (
    <div className="w-full flex flex-col items-center">
      <div className="w-full px-[1rem] sm:px-[4.5rem] flex flex-col items-center">
        <div className="w-full my-[3rem] sm:my-[6rem] max-w-[85.5rem]">
          <TermsBody />
        </div>
      </div>
    </div>
  );
}
