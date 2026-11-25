import type { Metadata } from "next";
import { PageHero } from "@/components/Blocks";
import { ArrowIcon, FacebookIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/Icons";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.name}: ${site.phoneDisplay}, ${site.address.line1}, Bhowana, Chiniot.`,
};

const channels = [
  {
    label: "Phone",
    value: site.phoneDisplay,
    href: `tel:${site.phoneIntl}`,
    Icon: PhoneIcon,
  },
  {
    label: "Phone (second line)",
    value: site.phone2Display,
    href: `tel:${site.phone2Intl}`,
    Icon: PhoneIcon,
  },
  {
    label: "WhatsApp",
    value: site.phoneDisplay,
    href: whatsappLink("Assalam o Alaikum."),
    Icon: WhatsAppIcon,
  },
  { label: "Email", value: site.email, href: `mailto:${site.email}`, Icon: MailIcon },
  {
    label: "Facebook page",
    value: "@bismillahacademy223",
    href: site.facebookPage,
    Icon: FacebookIcon,
  },
  {
    label: "Facebook group",
    value: "Bismillah Educational Complex",
    href: site.facebookGroup,
    Icon: FacebookIcon,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact"
        title="Contact us"
        urdu="رابطہ کریں"
        lead="Call, message or visit. Parents, students and teachers are welcome."
      />

      <section className="section">
        <div className="wrap split">
          <ul className="channels">
            {channels.map(({ label, value, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  <Icon width={22} height={22} />
                  <span>
                    <small>{label}</small>
                    <strong>{value}</strong>
                  </span>
                  <ArrowIcon />
                </a>
              </li>
            ))}
          </ul>

          <div className="visit">
            <PinIcon width={34} height={34} />
            <h2>Campus address</h2>
            <address>
              {site.name}
              <br />
              {site.address.line1}
              <br />
              {site.address.line2}
              <br />
              {site.address.line3}
            </address>
            <a
              className="btn btn-primary"
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Google Maps <ArrowIcon />
            </a>
            <p>Please call before you travel to confirm office timing.</p>
          </div>
        </div>
      </section>
    </>
  );
}
