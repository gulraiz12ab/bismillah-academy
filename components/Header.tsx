"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import { MailIcon, PhoneIcon, PinIcon } from "./Icons";
import Logo from "./Logo";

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
            {site.address.line1}, Tehsil Bhowana, Chiniot
          </span>
          <span className="utility-links">
            <a className="utility-item" href={`mailto:${site.email}`}>
              <MailIcon width={15} height={15} />
              {site.email}
            </a>
            <span className="utility-item">
              <PhoneIcon width={15} height={15} />
              <a href={`tel:${site.phoneIntl}`}>{site.phoneDisplay}</a>
              <span aria-hidden="true">/</span>
              <a href={`tel:${site.phone2Intl}`}>{site.phone2Display}</a>
            </span>
          </span>
        </div>
      </div>

      <header className="masthead">
        <div className="wrap masthead-row">
          <Link href="/" className="brand" aria-label={`${site.name}, home`}>
            <Logo size={58} priority decorative />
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
            <Link href="/admissions" className="btn btn-primary nav-cta">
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
