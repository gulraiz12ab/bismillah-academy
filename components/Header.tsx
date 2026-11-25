"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import Crest from "./Crest";
import { MailIcon, PhoneIcon, PinIcon } from "./Icons";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <div className="utility">
        <div className="wrap utility-row">
          <span className="utility-item">
            <PinIcon width={15} height={15} />
            {site.address.line1}, Bhowana, Chiniot
          </span>
          <span className="utility-links">
            <a className="utility-item" href={`mailto:${site.email}`}>
              <MailIcon width={15} height={15} />
              {site.email}
            </a>
            <a className="utility-item" href={`tel:${site.phoneIntl}`}>
              <PhoneIcon width={15} height={15} />
              {site.phoneDisplay}
            </a>
          </span>
        </div>
      </div>

      <header className="masthead">
        <div className="wrap masthead-row">
          <Link href="/" className="brand">
            <Crest size={40} />
            <span className="brand-text">
              <strong>Bismillah</strong>
              <small>Educational Complex</small>
            </span>
          </Link>

          <nav id="site-nav" className={open ? "nav is-open" : "nav"} aria-label="Main">
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/admissions" className="btn btn-maroon nav-cta">
              Admissions
            </Link>
          </nav>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="menu-lines" aria-hidden="true" />
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>
    </>
  );
}
