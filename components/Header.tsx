"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { SiteContent } from "@/lib/content";
import { resources, resourceMenu, type ResourceItem } from "@/lib/resources";

const icons: Record<ResourceItem["icon"], React.ReactNode> = {
  palette: <path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.8-.9 1.4-2-.5-1.4.3-2.5 1.8-2.5H17a4 4 0 0 0 4-4c0-5-4-9.5-9-9.5zM7.5 11.5h.01M10 7.5h.01M14.5 7.5h.01" />,
  brush: <path d="M4 20c2.5 0 4-1.2 4-3.5a2.5 2.5 0 0 0-5 0M9.5 14.5 19 5l1.5 1.5-9.5 9.5z" />,
  eye: <path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12zm10 2.8a2.8 2.8 0 1 0 0-5.6 2.8 2.8 0 0 0 0 5.6z" />,
  calendar: <path d="M4 6.5h16v13H4zM4 10.5h16M8 4v4M16 4v4" />,
  puzzle: <path d="M9.5 4.5a2 2 0 1 1 4 0V6H19v5.5h-1.5a2 2 0 1 0 0 4H19V20h-5.5v-1.5a2 2 0 1 0-4 0V20H5v-5.5H3.5a2 2 0 1 1 0-4H5V6h4.5z" />,
};

function ResourceLink({ href, external, children, ...rest }: { href: string; external?: boolean; children: React.ReactNode; className?: string; "data-cta"?: string }) {
  if (external || href.startsWith("mailto:")) {
    return (
      <a href={href} {...(external ? { rel: "noopener" } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}

export default function Header({ site }: { site: SiteContent["site"] }) {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(false);
    };
    const onDown = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) setMenu(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [menu]);

  return (
    <header className="site-header">
      <div className="wrap">
        <Link className="logo" href="/" aria-label={site.logoAriaLabel}>
          {site.logoText}
          <span className="dot">.</span>
        </Link>
        <button
          className="menu-btn"
          type="button"
          aria-label={open ? "Close menu" : site.menuButtonLabel}
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2D2D2D" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
        <nav
          id="nav"
          className={open ? "nav open" : "nav"}
          aria-label="Primary"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) {
              setOpen(false);
              setMenu(false);
            }
          }}
        >
          {site.nav.map((item) =>
            item.href.replace(/\/$/, "") === "/resources" ? (
              <div className="nav-drop" ref={dropRef} key={item.label}>
                <button className="nav-trigger" type="button" aria-expanded={menu} aria-controls="resources-menu" onClick={() => setMenu((v) => !v)}>
                  {item.label}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={menu ? "M5 15l7-7 7 7" : "M5 9l7 7 7-7"} />
                  </svg>
                </button>
                <div id="resources-menu" className="mega" hidden={!menu}>
                  <div className="mega-col mega-main">
                    <p className="mega-label">Discover</p>
                    <ul>
                      {resources.map((r) => (
                        <li key={r.id}>
                          <ResourceLink className="mega-item" href={r.menuHref || r.href} external={r.external} data-cta={`menu-${r.id}`}>
                            <span className="mega-icon" style={{ background: r.bg }}>
                              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2D2D2D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                {icons[r.icon]}
                              </svg>
                            </span>
                            <span>
                              <b>{r.name}</b>
                              <em>{r.blurb}</em>
                            </span>
                          </ResourceLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mega-col">
                    <p className="mega-label">Connect</p>
                    <ul>
                      {resourceMenu.connect.map((l) => (
                        <li key={l.label}>
                          <ResourceLink className="mega-link" href={l.href} external={"external" in l && l.external}>
                            {l.label}
                          </ResourceLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mega-col">
                    <p className="mega-label">Get started</p>
                    <ul>
                      {resourceMenu.getStarted.map((l) => (
                        <li key={l.label}>
                          <ResourceLink className="mega-link" href={l.href} external={"external" in l && l.external}>
                            {l.label}
                          </ResourceLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ) : (
              <Link key={item.label} href={item.href}>
                {item.label}
              </Link>
            ),
          )}
          <Link className="btn btn-sm btn-magenta" href={site.navCta.href}>
            {site.navCta.label}
          </Link>
        </nav>
      </div>
    </header>
  );
}
