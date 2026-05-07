import Link from "next/link";

const reasons = [
  "Top-notch equipment",
  "Certified & experienced trainers",
  "Customized workout plans",
  "Clean, motivated & friendly environment",
  "Proven results & member satisfaction",
];

const testimonials = [
  {
    quote: "The trainers really care and push you to be your best. Best gym I've ever joined!",
    name: "Ahmed R.",
    since: "Member since 2022",
    initials: "AR",
  },
  {
    quote: "Amazing atmosphere, great equipment and real results.",
    name: "Sarah K.",
    since: "Member since 2023",
    initials: "SK",
  },
  {
    quote: "I've never felt stronger or more confident. Total Fitness changed my life!",
    name: "Bilal M.",
    since: "Member since 2021",
    initials: "BM",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="section-dark border-t border-brand-border">
      <div className="container-custom grid grid-cols-1 lg:grid-cols-[5fr_1px_7fr] gap-0 items-start">

        {/* Left — Why Choose Us */}
        <div className="pr-0 lg:pr-14 pb-12 lg:pb-0">
          <p className="red-label mb-3">Why Us</p>
          <h2 className="heading-section text-brand-white mb-10">
            Why Choose Us?
          </h2>

          <ul className="flex flex-col gap-5 mb-12 list-none p-0 m-0">
            {reasons.map((reason) => (
              <li key={reason} className="flex items-center gap-4">
                <span className="shrink-0 w-7 h-7 rounded-full border-2 border-brand-red flex items-center justify-center">
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                    <path d="M2.5 6.5l3 3 5-5" stroke="#d71920" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                <span className="font-body text-sm text-brand-white leading-relaxed">
                  {reason}
                </span>
              </li>
            ))}
          </ul>

          <Link href="/join" className="btn-outline">
            Join the Community &nbsp;→
          </Link>
        </div>

        {/* Vertical divider */}
        <div className="hidden lg:block bg-brand-border w-px self-stretch" />

        {/* Right — Testimonials */}
        <div className="pl-0 lg:pl-14 pt-12 lg:pt-0">
          <p className="red-label mb-3">Testimonials</p>
          <h2 className="heading-section text-brand-white mb-10">
            What Our Members Say
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-brand-card border border-brand-border flex flex-col gap-4 p-6 hover:border-brand-red transition-all duration-300"
                style={{ borderRadius: "var(--radius-card)" }}
              >
                {/* Large quote mark */}
                <div
                  className="font-heading text-brand-red leading-none select-none"
                  style={{ fontSize: "3.5rem", lineHeight: 0.8 }}
                >
                  "
                </div>

                <p className="text-brand-muted text-sm leading-relaxed flex-1">
                  {t.quote}
                </p>

                {/* Stars */}
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#d71920">
                      <path d="M7 1l1.545 3.13L12 4.635l-2.5 2.435.59 3.44L7 8.885l-3.09 1.625.59-3.44L2 4.635l3.455-.505L7 1z"/>
                    </svg>
                  ))}
                </div>

                {/* Divider */}
                <div className="h-px bg-brand-border" />

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-card-2 border border-brand-border flex items-center justify-center shrink-0 overflow-hidden">
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <circle cx="14" cy="10" r="5" fill="#b7b7b7"/>
                      <path d="M4 26c0-5.523 4.477-10 10-10s10 4.477 10 10" fill="#b7b7b7"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-condensed text-sm font-bold text-brand-white uppercase tracking-wide leading-none mb-1">
                      {t.name}
                    </p>
                    <p className="text-xs text-brand-muted leading-none">{t.since}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
