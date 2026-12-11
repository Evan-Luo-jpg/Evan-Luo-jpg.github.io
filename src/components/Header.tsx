import Image from "next/image";
import { profile } from "@/data/site";

export const NAV = [
  { href: "#top", label: "Home" },
  { href: "#research", label: "Research" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header id="top">
      <div className="banner">
        {/* AI-generated illustration (public/banner.webp); name + tagline are real text on top */}
        <Image src="/banner.webp" alt="" width={2304} height={438} priority />
        <div className="banner-text">
          <h1 className="pixel">{profile.name.toUpperCase()}</h1>
          <p className="banner-tagline">{profile.tagline}</p>
        </div>
      </div>
      <p className="banner-tagline-mobile">{profile.tagline}</p>
      <nav className="nav" aria-label="Sections">
        {NAV.map((n, i) => (
          <span key={n.href} className="contents">
            {i > 0 && (
              <span className="sep" aria-hidden>
                |
              </span>
            )}
            <a href={n.href}>{n.label.toUpperCase()}</a>
          </span>
        ))}
      </nav>
    </header>
  );
}
