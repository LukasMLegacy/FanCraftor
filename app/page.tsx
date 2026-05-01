import type { Metadata } from "next";
import { AgeGateLink } from "@/components/AgeGateLink";
import { CreatorCard } from "@/components/CreatorCard";
import { creators, countries, FLAG_CDN } from "@/lib/models";

export const metadata: Metadata = {
  title: "Discover creative talent & professionals",
  description:
    "Fancraftor is a discovery directory for digital creators, artists, and independent specialists. Browse featured profiles and explore talent by region.",
  openGraph: {
    title: "Discover creative talent · Fancraftor",
    description:
      "Browse featured professionals and creative talent in one curated directory.",
    url: "https://fancraftor.com/",
  },
  twitter: {
    title: "Discover creative talent · Fancraftor",
    description:
      "Browse featured professionals and creative talent in one curated directory.",
  },
};

export default function HomePage() {
  return (
    <div className="w-full flex flex-col items-center">
      <div className="w-full px-[1rem] sm:px-[4.5rem] flex flex-col items-center">
        <div className="w-full my-[3rem] sm:my-[6rem] max-w-[85.5rem]">
          <div className="w-full flex flex-col items-center">
            <h1 className="home-title max-w-[38rem] text-center text-[2.25rem]/[2.5rem] sm:text-[3.5rem]/[4rem]">
              <span className="home-title-playfair">Discover </span>
              <span className="home-title-manrope">
                creative <br />
                professionals & 
              </span>
              <span className="home-title-playfair">digital talent</span>
            </h1>
            <h2 className="home-description text-[0.875rem] sm:text-[1rem] mt-[1rem] text-center max-w-[38rem]">
              A curated directory for teams and brands to explore portfolios,
              specialties, and regional talent in one streamlined experience.
            </h2>
          </div>
        </div>
      </div>

      <div className="w-full px-[1rem] sm:px-[4.5rem] flex flex-col items-center">
        <div className="w-full flex flex-col max-w-[85.5rem]">
          <div className="section-title text-[1.875rem] sm:text-[2.25rem]">
            Featured profiles
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-[1.25rem] gap-y-[1.5rem] mt-[1.5rem] mb-[4rem]">
            {creators.map((c) => (
              <CreatorCard key={c.nickname} creator={c} />
            ))}
          </div>
        </div>
      </div>

      <div className="w-full px-[1rem] sm:px-[4.5rem] flex flex-col items-center">
        <div className="mt-[1.5rem] mb-[4rem] w-full flex justify-center max-w-[85.5rem]">
          <AgeGateLink className="inline-flex justify-center">
            <span className="button-secondary cursor-pointer inline-block text-center">
              View full directory
            </span>
          </AgeGateLink>
        </div>
      </div>

      <div className="dark-section w-full">
        <div className="w-full px-[1rem] sm:px-[4.5rem] flex flex-col items-center">
          <div className="w-full flex flex-col py-[4.5rem] max-w-[85.5rem]">
            <h2 className="section-title text-[1.875rem] sm:text-[2.25rem]">
              Browse by region
            </h2>
            <h3 className="home-description text-[0.875rem] sm:text-[1rem] mt-[0.75rem] max-w-[41rem]">
              Explore talent organized by country and market.
            </h3>
            <div className="w-full mt-[3rem] flex flex-row gap-[0.875rem] flex-wrap">
              <div
                className="w-full grid gap-[1.25rem]"
                style={{
                  gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
                }}
              >
                {countries.map((country) => (
                  <AgeGateLink key={country.iso} className="w-full h-full">
                    <div className="country-card px-[1.5rem] py-[1rem] flex flex-col items-center justify-center gap-[1rem] w-full h-full flex-wrap text-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        className="country-flag-img"
                        src={FLAG_CDN(country.iso)}
                        alt=""
                        width={50}
                        height={50}
                        loading="lazy"
                        decoding="async"
                      />
                      <h4 className="country-card-text text-[1.25rem] md:text-[1.5rem]">
                        {country.name}
                      </h4>
                    </div>
                  </AgeGateLink>
                ))}
              </div>
            </div>
            <div className="mt-[3rem] w-full flex justify-center">
              <AgeGateLink className="inline-flex justify-center">
                <span className="button-secondary cursor-pointer inline-block text-center">
                  Open regional listings
                </span>
              </AgeGateLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
