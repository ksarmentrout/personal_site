// Site-wide settings. Edit the nav menu, site title, or analytics here.

export const SITE = {
  title: "Keaton Armentrout",
  description: "Keaton Armentrout personal site",
  author: "@keaton_sa",
  // GoatCounter site code (the "MYCODE" in https://MYCODE.goatcounter.com).
  // Leave empty to turn analytics off.
  goatcounter: "",
}

// Navigation menu, in order. Used by both the desktop header and the mobile
// (burger) menu. `{ divider: true }` draws the "|" separator on desktop only.
export const NAV = [
  { label: "Main", href: "/" },
  { label: "CV", href: "/cv/" },
  { label: "Writing", href: "/writing/" },
  { label: "Works", href: "/works/" },
  { label: "Music", href: "https://mossives.bandcamp.com" },
  { divider: true },
  { label: "Are.na", href: "https://are.na/keaton-armentrout/" },
  { label: "GitHub", href: "https://github.com/ksarmentrout" },
]
