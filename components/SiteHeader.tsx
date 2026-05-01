"use client";

import Link from "next/link";
import { useEffect } from "react";

function paint(theme: string) {
  const isDark = theme === "dark";
  document.querySelectorAll(".theme-icon").forEach((el) => {
    (el as HTMLElement).textContent = isDark ? "☀" : "☾";
  });
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", isDark ? "#101011" : "#ffffff");
}

export function SiteHeader() {
  useEffect(() => {
    paint(document.documentElement.getAttribute("data-theme") || "light");
  }, []);

  function toggle() {
    const next =
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "light"
        : "dark";
    document.documentElement.setAttribute("data-theme-transition", "1");
    document.documentElement.setAttribute("data-theme", next);
    paint(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* ignore */
    }
    requestAnimationFrame(() => {
      setTimeout(() => {
        document.documentElement.removeAttribute("data-theme-transition");
      }, 50);
    });
  }

  return (
    <div className="menu-wrapper flex justify-center py-[1.25rem] sm:py-[0rem] sticky top-0 z-80">
      <div className="w-full px-[1rem] sm:px-[4.5rem] flex flex-col items-center">
        <div className="flex flex-row gap-[2rem] items-center justify-between h-100 max-h-[2.25rem] sm:max-h-[5.5rem] sm:py-[1.25rem] max-w-[85.5rem] w-full">
          <div className="flex flex-row gap-[2rem] items-center w-full">
            <Link href="/" className="menu-logo-text">
              Fancraftor
            </Link>
          </div>
          <div className="flex flex-row gap-[1.5rem] items-center hidden xl:flex">
            <button
              type="button"
              className="theme-toggle"
              id="theme-toggle-desktop"
              aria-label="Toggle theme"
              onClick={toggle}
            >
              <span className="theme-icon" aria-hidden="true">
                ☾
              </span>
            </button>
          </div>
          <div className="flex flex-row gap-[1rem] xl:hidden">
            <button
              type="button"
              className="theme-toggle xl:hidden cursor-pointer"
              id="theme-toggle-mobile"
              aria-label="Toggle theme"
              onClick={toggle}
            >
              <span className="theme-icon" aria-hidden="true">
                ☾
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
