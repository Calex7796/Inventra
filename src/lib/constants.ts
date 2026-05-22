export const SITE = {
  name: "Inventra",
  tagline: "Inventory that runs itself",
  description:
    "Smart inventory automation for grocery stores, mini markets, and small businesses. Connect your POS, track stock in real time, and let AI-powered purchasing keep your shelves full.",
  email: "hello@inventra.io",
  phone: "+1 (555) 284-9100",
  address: "1200 Market Street, Suite 400, San Francisco, CA 94103",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#benefits", label: "Benefits" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
