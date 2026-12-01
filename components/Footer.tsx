import Link from "next/link";
import Reveal from "./Reveal";

const contact = {
  phone: "+91 74149 97848",
  projectsEmail: "availarch@gmail.com",
  collabEmail: "availarch@gmail.com",
  address: [
    "Shop No - 5, Survey No 13/1/1/2 J. M. Chember, Kalewadi Pimpri",
    "Pune, Maharashtra 411017",
  ],
  instagram: "https://www.instagram.com/avail_arch?psln=MTRhMWpndGMwbG54eg==",
  facebook: "#",
  pinterest: "#",
  map: "https://www.google.com/maps/place/Shree+Furniture/@18.6170851,73.7890877,883m/data=!3m1!1e3!4m6!3m5!1s0x3bc2b9acf141f5bf:0x514ecbeb462a66c3!8m2!3d18.6173691!4d73.791106!16s%2Fg%2F11sxvg3fyb?entry=ttu&g_ep=EgoyMDI2MTEwMS4wIKXMDSoASAFQAw%3D%3D",
};

const labelClass = "text-sm text-cream/60";
const linkClass =
  "block text-cream transition-opacity duration-300 hover:opacity-70";
const iconClass = "transition-transform duration-300 hover:scale-110";

export default function Footer() {
  return (
    <footer className="bg-accent px-6 pb-8 pt-16 text-cream md:px-12 md:pt-20">
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr] md:gap-16">

          {/* Statement */}
          <Reveal>
            <h2 className="max-w-md font-heading text-3xl leading-snug md:text-4xl">
              Have a project in mind? Get in touch with us to discuss your
              ideas, questions or potential collaborations.
            </h2>
          </Reveal>

          {/* Projects + Collaborations */}
          <Reveal delay={0.1} className="flex flex-col gap-10">
            <div className="space-y-1">
              <p className={`${labelClass} mb-3`}>For projects</p>
              <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className={linkClass}>
                {contact.phone}
              </a>
              <a href={`mailto:${contact.projectsEmail}`} className={linkClass}>
                {contact.projectsEmail}
              </a>
            </div>

            <div className="space-y-1">
              <p className={`${labelClass} mb-3`}>For collaborations</p>
              <a href={`mailto:${contact.collabEmail}`} className={linkClass}>
                {contact.collabEmail}
              </a>
            </div>
          </Reveal>

          {/* Address + Social */}
          <Reveal delay={0.2} className="flex flex-col gap-10">
            <div className="space-y-1">
              <p className={`${labelClass} mb-3`}>Address</p>
              {contact.address.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            <div className="flex items-center gap-6">

              {/* Instagram */}
              <a
                href={contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className={iconClass}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>

              {/* Google Maps */}
              <a
                href={contact.map}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Find us on Google Maps"
                className={iconClass}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </a>

              {/* Facebook and Pinterest (hidden for now: remove this comment to show them)
              <a
                href={contact.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className={iconClass}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M13.5 20v-7h2.5l.5-3h-3V8.5c0-.9.4-1.5 1.6-1.5H16.5V4.3C16 4.2 15.2 4 14.3 4 12.2 4 10.8 5.3 10.8 7.7V10H8.5v3h2.3v7" />
                </svg>
              </a>

              <a
                href={contact.pinterest}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pinterest"
                className={iconClass}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M10.5 20l1.5-6.5M9.5 12c-.5-3 1-5 3.5-5 2 0 3 1.5 3 3 0 2.5-1.5 4-3.2 4-.9 0-1.5-.5-1.8-1" />
                </svg>
              </a>
              */}

            </div>
          </Reveal>

        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col gap-4 border-t border-cream/20 pt-6 text-sm text-cream/60 md:flex-row md:items-center md:justify-between">
          <p>© 2026 AvailArch. All rights reserved.</p>
          <div className="flex gap-8">
            <Link href="/privacy" className="transition-colors hover:text-cream">Privacy policy</Link>
            <Link href="/terms" className="transition-colors hover:text-cream">Terms of service</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}