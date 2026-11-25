import Link from "next/link";
import { nav, site, whatsappLink } from "@/lib/site";
import { FacebookIcon, PhoneIcon, WhatsAppIcon } from "./Icons";
import Logo from "./Logo";

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="wrap footer-grid">
          <div className="footer-intro">
            <Logo size={92} decorative />
            <p className="footer-name">{site.name}</p>
            <p className="footer-motto">{site.motto}</p>
            <p>{site.formalName}</p>
          </div>

          <div>
            <h2>Pages</h2>
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/admissions">Admissions</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2>Visit</h2>
            <address>
              {site.address.line1}
              <br />
              {site.address.line2}
              <br />
              {site.address.line3}
            </address>
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
              Open in Google Maps
            </a>
          </div>

          <div>
            <h2>Contact</h2>
            <ul>
              <li>
                <a href={`tel:${site.phoneIntl}`}>{site.phoneDisplay}</a>
              </li>
              <li>
                <a href={`tel:${site.phone2Intl}`}>{site.phone2Display}</a>
              </li>
              <li>
                <a className="break" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </li>
              <li>
                <a href={site.facebookPage} target="_blank" rel="noopener noreferrer">
                  Facebook page
                </a>
              </li>
              <li>
                <a href={site.facebookGroup} target="_blank" rel="noopener noreferrer">
                  Facebook group
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="wrap footer-base">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <a href={site.facebookGroup} target="_blank" rel="noopener noreferrer">
            <FacebookIcon width={16} height={16} /> Join our community
          </a>
        </div>
      </footer>

      <div className="action-bar">
        <a href={`tel:${site.phoneIntl}`}>
          <PhoneIcon /> Call
        </a>
        <a
          href={whatsappLink("Assalam o Alaikum. I would like information about Bismillah Educational Complex.")}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon /> WhatsApp
        </a>
      </div>
    </>
  );
}
