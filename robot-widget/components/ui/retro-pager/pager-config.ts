export type PagerState =
  | "idle"
  | "floating"
  | "particles"
  | "cable-entering"
  | "connecting"
  | "screen-startup"
  | "contact-ready";

export type ScreenPhase =
  | "blank"
  | "particles"
  | "scanline"
  | "orb"
  | "logo"
  | "contact";

export const PAGER_CONTACT_CONFIG = {
  name: "Anjan Prajapati",
  phone: "+919372275064",
  phoneDisplay: "+91 9372275064",
  email: "anjanp93722@gmail.com",
  emailSubject: "Portfolio Inquiry — Let's Connect",
  emailBody: "Hi Anjan, I explored your portfolio and would love to connect.",
  socials: {
    instagram: "https://x.com/AnjanXPrajapati",
    linkedin: "https://linkedin.com/in/anjanprajapati",
    github: "https://github.com/Anjan007-git",
  },
} as const;
