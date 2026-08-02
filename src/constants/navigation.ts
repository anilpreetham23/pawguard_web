export interface NavLink {
  label: string;
  href: string;
}

export const primaryNavLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Adopt", href: "/adoption" },
  { label: "Rescue", href: "/rescue" },
  { label: "Lost & Found", href: "/lost-found" },
  { label: "Community", href: "/community" },
  { label: "Donate", href: "/donate" },
  { label: "Contact", href: "/contact" },
];

export const donateCtaLink: NavLink = { label: "Donate", href: "/donate" };
