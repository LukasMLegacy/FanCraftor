import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "DMCA",
  description: "Contact information for rights-related inquiries.",
  alternates: { canonical: "https://fancraftor.com/dmca-takedown" },
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
};

export default function DmcaPage() {
  return (
    <div className="w-full flex flex-col items-center">
      <div className="w-full px-[1rem] sm:px-[4.5rem] flex flex-col items-center">
        <div className="w-full my-[3rem] sm:my-[6rem] max-w-[85.5rem]">
          <div className="w-full flex flex-col max-w-[56rem] mx-auto">
            <h1 className="cms-title mb-[2rem]">DMCA Takedown</h1>
            <div className="cms-subtitle mb-[0rem]">Hey creators!</div>
            <div className="cms-subtitle mb-[2rem]">
              You might be surprised to find this page—an article about you?
              That&apos;s pretty cool.
            </div>
            <div className="cms-description mb-[0.5rem]">
              I&apos;m John, the founder of{" "}
              <Link className="footer-link" href="https://fancraftor.com/">
                Fancraftor.com
              </Link>
              .
            </div>
            <div className="cms-description mb-[2rem]">
              My mission has always been to help creators promote their profiles
              without needing to lift a finger—while we earn a small portion
              through ads.
            </div>
            <div className="cms-description mb-[2rem]">
              The most common message I get from creators is how much they
              appreciate the article. I truly love hearing from you, and
              I&apos;m committed to always supporting you—never harming you in
              any way.
            </div>
            <div className="cms-description mb-[1rem]">
              That said, I do receive messages from 1–2 creators a week about
              DMCA concerns, so I want to be completely clear:
            </div>
            <div className="cms-description mb-[2rem]">
              <ul>
                <li>
                  We do not download, copy, or host any of your media (images,
                  videos, etc.) on our servers—we do not steal your content.
                </li>
                <li>
                  We clearly state that we do not own or claim any rights to
                  your media. On the contrary, we give full credit to you.
                </li>
                <li>
                  We do not allow any uploads of content to our platform (no
                  leaks or unauthorized material).
                </li>
                <li>We strongly discourage any form of content leaking.</li>
                <li>
                  Think of it like Google Images—we don&apos;t store the
                  content, we just link or embed it.
                </li>
                <li>
                  Legally, linking, embedding, or framing public images is
                  allowed.
                </li>
              </ul>
            </div>
            <div className="cms-description mb-[1rem]">
              Still, if you&apos;d prefer not to be featured, I completely
              respect that. Just send an email to{" "}
              <Link className="footer-link" href="mailto:hello@fancraftor.com">
                hello@fancraftor.com
              </Link>
              , and I&apos;ll permanently remove your profile from{" "}
              <Link className="footer-link" href="https://fancraftor.com/">
                Fancraftor.com
              </Link>
              .
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
