"use client";

import type { CreatorCard as Creator } from "@/lib/models";
import { AgeGateLink } from "@/components/AgeGateLink";

const heartPath =
  "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";
const checkPath = "M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z";
const photoPath =
  "M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z";
const videoPath =
  "M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z";
const subsPath =
  "M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z";

type Props = { creator: Creator };

export function CreatorCard({ creator }: Props) {
  const hasPhoto = Boolean(creator.imageSrc);

  /** Plain img: reliable with AgeGateLink + flex; next/image fill was not painting in this layout. */
  return (
    <AgeGateLink className="block w-full h-full min-w-0">
      <div className="profile-card w-full min-w-0 flex flex-col self-stretch rounded-[0.375rem] cursor-pointer">
        <div
          className={
            hasPhoto
              ? "profile-card-image-wrapper relative overflow-hidden w-full shrink-0 h-[17rem] sm:h-[20rem] max-h-[17rem] sm:max-h-[20rem]"
              : "profile-card-image-wrapper no-profile-photo relative overflow-hidden w-full shrink-0 max-h-[17rem] sm:max-h-[20rem]"
          }
        >
          {hasPhoto ? (
            // eslint-disable-next-line @next/next/no-img-element -- intentional: layout + flex + client <a> wrapper
            <img
              src={creator.imageSrc}
              alt=""
              className="profile-card-image absolute inset-0 z-0 h-full w-full object-cover"
              loading="eager"
              decoding="async"
              draggable={false}
            />
          ) : (
            <div className="profile-card-placeholder" aria-hidden="true">
              {creator.initials}
            </div>
          )}
          {creator.freeTrial ? (
            <div className="profile-card-chip absolute top-[0.75rem] right-[0.75rem] z-20">
              <div className="profile-card-chip-text text-[0.5rem] sm:text-[0.625rem]">
                Spotlight
              </div>
            </div>
          ) : null}
          <div className="likes-row absolute flex flex-row items-center gap-[0.25rem] bottom-[0.875rem] left-[0.875rem] z-20 pointer-events-none">
            <svg
              className="icon-svg w-[1.125rem] h-[1.125rem]"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path fill="currentColor" d={heartPath} />
            </svg>
            <div className="profile-card-image-text text-[0.875rem]">
              {creator.likes}
            </div>
          </div>
        </div>
        <div className="w-full min-w-0 flex flex-col p-[0.75rem]">
          <div className="profile-card-nick text-[0.75rem] sm:text-[0.875rem]">
            <h3 className="opacity-50">@{creator.nickname}</h3>
            {creator.verified ? (
              <svg
                className="w-[0.75rem] h-[0.75rem] icon-svg opacity-100"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path fill="currentColor" d={checkPath} />
              </svg>
            ) : null}
          </div>
          <h3 className="profile-card-name text-[1rem] sm:text-[1.25rem]">
            {creator.name}
          </h3>
          <div className="profile-card-tags">
            <h4 className="profile-card-tag text-[0.75rem] sm:text-[0.875rem]">
              <svg
                className="w-[0.875rem] h-[0.875rem] sm:w-[1rem] sm:h-[1rem] icon-svg opacity-60"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path fill="currentColor" d={photoPath} />
              </svg>
              {creator.photos}
            </h4>
            <h4 className="profile-card-tag text-[0.75rem] sm:text-[0.875rem]">
              <svg
                className="w-[0.875rem] h-[0.875rem] sm:w-[1rem] sm:h-[1rem] icon-svg opacity-60"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path fill="currentColor" d={videoPath} />
              </svg>
              {creator.videos}
            </h4>
            <h4 className="profile-card-tag text-[0.75rem] sm:text-[0.875rem]">
              <svg
                className="w-[0.875rem] h-[0.875rem] sm:w-[1rem] sm:h-[1rem] icon-svg opacity-60"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path fill="currentColor" d={subsPath} />
              </svg>
              {creator.subs} subs
            </h4>
          </div>
        </div>
      </div>
    </AgeGateLink>
  );
}
