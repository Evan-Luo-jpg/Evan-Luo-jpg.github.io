import { profile } from "@/data/site";

/**
 * 88x31 badges. Keep these TRUE: only claim what the site actually is/does.
 * `href` makes a badge a link.
 */
const BADGES: { l: string; r: string; href?: string }[] = [
  { l: "BUILT", r: "WITH NEXT.JS" },
  { l: "HOST", r: "GITHUB PAGES" },
  { l: "0", r: "TRACKERS" },
  { l: "</>", r: "VIEW SOURCE", href: profile.sourceRepo },
];

export default function Footer() {
  return (
    <footer className="footer">
      <ul className="badges">
        {BADGES.map((b) => {
          const inner = (
            <>
              <span className="l">{b.l}</span>
              <span className="r">{b.r}</span>
            </>
          );
          return (
            <li key={b.r}>
              {b.href ? (
                <a className="badge" href={b.href} target="_blank" rel="noopener noreferrer">
                  {inner}
                </a>
              ) : (
                <span className="badge">{inner}</span>
              )}
            </li>
          );
        })}
      </ul>
      <p className="muted">
        &copy; {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  );
}
