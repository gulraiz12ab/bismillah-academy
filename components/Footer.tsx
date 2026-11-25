import Link from "next/link";
import { site, whatsappLink } from "@/lib/site";
import { ArrowIcon, FacebookIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";
import Logo from "./Logo";

const programmes = [
  { href: "/school", label: "School System", note: "Play Group to Matric" },
  { href: "/academy", label: "Board Academy", note: "Class 9 to 2nd Year" },
  { href: "/test-series", label: "Test Series", note: "3,500+ institutions" },
  { href: "/forces-coaching", label: "Pak Forces Coaching", note: "Military College entry" },
  { href: "/study-material", label: "Study Material", note: "MCQs and papers" },
  { href: "/e-sheet", label: "E-Sheet Maker", note: "Free for institutions" },
];

const institution = [
  { href: "/about", label: "About us" },
  { href: "/admissions", label: "Admissions" },
  { href: "/contact", label: "Contact" },
];

const whatsapp = whatsappLink(
  "Assalam o Alaikum. I would like information about Bismillah Educational Complex.",
);

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="wrap footer-top">
          <Link href="/" className="footer-brand" aria-label={`${site.name}, home`}>
            <Logo size={104} decorative />
            <span>
              <span className="footer-name">{site.name}</span>
              <span className="footer-motto">Morals · Mastery · Mission</span>
            </span>
          </Link>
          <p className="footer-urdu urdu" lang="ur" dir="rtl">
            دین کے ساتھ دنیا کی تعلیم
          </p>
        </div>

        <div className="wrap footer-grid">
          <div className="footer-about">
            <h2>The institution</h2>
            <p>
              A school, a board academy and a Punjab-wide test series from Chak No. 223 J/B,
              Tehsil Bhowana. Part of the Bismillah Educational Project of Pakistan, led by{" "}
              {site.director}.
            </p>
            <p className="footer-tags">
              <span>{site.system}</span>
              <span>EMIS No. {site.emis}</span>
            </p>
          </div>

          <nav aria-label="Programmes">
            <h2>Study with us</h2>
            <ul className="footer-programmes">
              {programmes.map((p) => (
                <li key={p.href}>
                  <Link href={p.href}>
                    <span>{p.label}</span>
                    <small>{p.note}</small>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Institution">
            <h2>Quick links</h2>
            <ul className="footer-links">
              {institution.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
            <h2 className="footer-h-gap">Visit</h2>
            <address>
              {site.address.line1}
              <br />
              {site.address.line2}
            </address>
            <a className="footer-map" href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
              Open in Google Maps <ArrowIcon width={16} height={16} />
            </a>
          </nav>

          <div>
            <h2>Contact</h2>
            <ul className="footer-contact">
              <li>
                <PhoneIcon width={18} height={18} />
                <span>
                  <small>Phone</small>
                  <a href={`tel:${site.phoneIntl}`}>{site.phoneDisplay}</a>
                  <span aria-hidden="true"> / </span>
                  <a href={`tel:${site.phone2Intl}`}>{site.phone2Display}</a>
                </span>
              </li>
              <li>
                <WhatsAppIcon width={18} height={18} />
                <span>
                  <small>WhatsApp</small>
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                    {site.phoneDisplay}
                  </a>
                </span>
              </li>
              <li>
                <MailIcon width={18} height={18} />
                <span>
                  <small>Email</small>
                  <a className="break" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </span>
              </li>
              <li>
                <PinIcon width={18} height={18} />
                <span>
                  <small>District</small>
                  Chiniot, Punjab, Pakistan
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="wrap footer-social">
          <p>Follow announcements, date sheets and results</p>
          <ul>
            <li>
              <a href={site.facebookPage} target="_blank" rel="noopener noreferrer">
                <FacebookIcon width={18} height={18} /> Facebook page
              </a>
            </li>
            <li>
              <a href={site.facebookGroup} target="_blank" rel="noopener noreferrer">
                <FacebookIcon width={18} height={18} /> Facebook group, 26,000+ members
              </a>
            </li>
            <li>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon width={18} height={18} /> WhatsApp
              </a>
            </li>
          </ul>
        </div>

        <div className="wrap footer-base">
          <span>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </span>
          <span>Bismillah Educational Project of Pakistan</span>
          <a href="#main" className="footer-top-link">
            Back to top
            <ArrowIcon width={16} height={16} />
          </a>
        </div>
      </footer>

      <div className="action-bar">
        <a href={`tel:${site.phoneIntl}`}>
          <PhoneIcon /> Call
        </a>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon /> WhatsApp
        </a>
      </div>
    </>
  );
}
