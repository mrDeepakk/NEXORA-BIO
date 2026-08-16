import { SECTION_IDS } from "../lib/constants";

export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Innovation", href: `#${SECTION_IDS.innovation}` },
  { label: "Technology", href: `#${SECTION_IDS.technology}` },
  { label: "Research", href: `#${SECTION_IDS.research}` },
  { label: "Capabilities", href: `#${SECTION_IDS.capabilities}` },
];

export const CTA_LINK = `#${SECTION_IDS.contact}`;