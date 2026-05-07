import Image from "next/image";
import Link from "next/link";

const quickLinks = ["Home", "About Us", "Services", "Trainers", "Gallery", "Contact"];

export default function Footer() {
  return (
    <footer className="bg-brand-dark border-t border-brand-border">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Col 1 — Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4 no-underline">
              <Image
                src="/logo.png"
                alt="Total Fitness Studio"
                width={52}
                height={52}
                style={{ filter: "brightness(0) invert(1)" }}
              />
              <div className="flex flex-col gap-0">
                <span className="font-heading text-2xl text-brand-white uppercase leading-none tracking-widest">Total</span>
                <span className="font-condensed text-xs font-bold text-brand-red uppercase leading-none" style={{ letterSpacing: "0.1em" }}>Fitness Studio</span>
              </div>
            </Link>

            <p className="text-brand-muted text-sm leading-relaxed mb-6">
              Your transformation starts here. Join Total Fitness Studio and become the strongest version of yourself.
            </p>

            {/* Social icons */}
            <div className="flex gap-3">
              {/* Facebook */}
              <a href="#" className="w-9 h-9 rounded-full border border-brand-border flex items-center justify-center hover:border-brand-red transition-colors duration-200" aria-label="Facebook">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              {/* Instagram */}
              <a href="#" className="w-9 h-9 rounded-full border border-brand-border flex items-center justify-center hover:border-brand-red transition-colors duration-200" aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="white" stroke="none"/>
                </svg>
              </a>
              {/* WhatsApp */}
              <a href="#" className="w-9 h-9 rounded-full border border-brand-border flex items-center justify-center hover:border-brand-red transition-colors duration-200" aria-label="WhatsApp">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2 — Quick Links */}
          <div>
            <h4 className="font-condensed text-sm font-bold text-brand-white uppercase tracking-widest mb-6">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3 list-none p-0 m-0">
              {quickLinks.map((link) => (
                <li key={link}>
                  <Link
                    href={`/${link.toLowerCase().replace(" ", "-")}`}
                    className="text-brand-muted text-sm hover:text-brand-red transition-colors duration-200 no-underline"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Contact */}
          <div>
            <h4 className="font-condensed text-sm font-bold text-brand-white uppercase tracking-widest mb-6">
              Contact Us
            </h4>
            <ul className="flex flex-col gap-4 list-none p-0 m-0">
              <li className="flex items-start gap-3">
                <svg className="shrink-0 mt-0.5" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d71920" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                <span className="text-brand-muted text-sm leading-relaxed">
                  201 AL SAFA G - opposite to Dubai Museum<br />Al Souq Al Kabeer - Al Fahidi - Dubai - UAE
                </span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d71920" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.79a16 16 0 0 0 6 6l.95-.95a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <span className="text-brand-muted text-sm">+971 58 554 9016</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d71920" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                </svg>
                <span className="text-brand-muted text-sm">info@totalfitnessstudio.ae</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d71920" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/>
                </svg>
                <span className="text-brand-muted text-sm">Open - Closes 1AM</span>
              </li>
            </ul>
          </div>

          {/* Col 4 — Get Started */}
          <div>
            <h4 className="font-condensed text-sm font-bold text-brand-white uppercase tracking-widest mb-6">
              Get Started
            </h4>
            <p className="text-brand-muted text-sm leading-relaxed mb-6">
              Ready to start your fitness journey?
            </p>
            <Link href="/join" className="btn-primary">
              Join Now &nbsp;→
            </Link>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-brand-border">
        <div className="container-custom py-5 text-center">
          <p className="text-brand-muted text-xs">
            © 2026 Total Fitness Studio. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
