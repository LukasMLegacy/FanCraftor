"use client";

import type { KeyboardEvent, MouseEvent, ReactNode } from "react";
import { AGE_GATE_MESSAGE, EXIT_URL } from "@/lib/models";

type Props = {
  children: ReactNode;
  className?: string;
};

function navigateToExit(newTab: boolean) {
  if (newTab) {
    window.open(EXIT_URL, "_blank", "noopener,noreferrer");
  } else {
    window.location.assign(EXIT_URL);
  }
}

export function AgeGateLink({ children, className }: Props) {
  const confirmAndGo = (newTab: boolean) => {
    if (!window.confirm(AGE_GATE_MESSAGE)) return;
    navigateToExit(newTab);
  };

  /** Left click; Ctrl/Cmd/Shift = open in new tab after confirm (same as browser would). */
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const newTab = e.ctrlKey || e.metaKey || e.shiftKey;
    confirmAndGo(newTab);
  };

  /** Middle-click “open in new tab” — must not use raw href without confirm. */
  const onAuxClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 1) return;
    e.preventDefault();
    e.stopPropagation();
    confirmAndGo(true);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLAnchorElement>) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    confirmAndGo(false);
  };

  return (
    <a
      href={EXIT_URL}
      className={className}
      onClick={onClick}
      onAuxClick={onAuxClick}
      onKeyDown={onKeyDown}
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}
