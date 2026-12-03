import type { SVGProps } from "react";

const base: SVGProps<SVGSVGElement> = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export const IconGlobe = () => (
  <svg {...base}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" />
  </svg>
);

export const IconGithub = () => (
  <svg {...base}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

export const IconDownload = () => (
  <svg {...base} strokeWidth={2}>
    <path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" />
  </svg>
);

export const IconCopy = () => (
  <svg {...base}>
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M5 15V6a2 2 0 0 1 2-2h8" />
  </svg>
);

export const IconLinkedin = () => (
  <svg {...base}>
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <path d="M8 11v5M8 8v.01M12 16v-5m0 2c0-1.5 1-2 2-2s2 .7 2 2.5V16" />
  </svg>
);

export const IconArrowUpRight = () => (
  <svg {...base} strokeWidth={2}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const FlagBR = () => (
  <svg viewBox="0 0 22 15" width="22" height="15" aria-hidden="true">
    <rect width="22" height="15" fill="#009c3b" />
    <path d="M11 1.6 20 7.5 11 13.4 2 7.5z" fill="#ffdf00" />
    <circle cx="11" cy="7.5" r="3.2" fill="#002776" />
  </svg>
);

export const FlagUK = () => (
  <svg viewBox="0 0 22 15" width="22" height="15" aria-hidden="true">
    <rect width="22" height="15" fill="#012169" />
    <path d="M0 0 22 15M22 0 0 15" stroke="#fff" strokeWidth="3" />
    <path d="M0 0 22 15M22 0 0 15" stroke="#c8102e" strokeWidth="1.2" />
    <path d="M11 0v15M0 7.5h22" stroke="#fff" strokeWidth="5" />
    <path d="M11 0v15M0 7.5h22" stroke="#c8102e" strokeWidth="3" />
  </svg>
);
