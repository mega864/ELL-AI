export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#hero" },
  { label: "Why testing is hard", href: "#problem" },
  { label: "How ELL-AI works", href: "#workflow" },
  { label: "See ELL-AI in action", href: "#demo" },
  { label: "Business value", href: "#value" },
  { label: "Team", href: "#about" },
];
