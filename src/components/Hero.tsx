import Image from "next/image";
import Link from "next/link";

const features = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
        <rect x="2" y="15" width="6" height="6" rx="1" fill="#d71920"/>
        <rect x="28" y="15" width="6" height="6" rx="1" fill="#d71920"/>
        <rect x="8" y="12" width="4" height="12" rx="1" fill="#d71920"/>
        <rect x="24" y="12" width="4" height="12" rx="1" fill="#d71920"/>
        <rect x="12" y="17" width="12" height="2" rx="1" fill="#d71920"/>
      </svg>
    ),
    title: "Modern Equipment",
    desc: "State-of-the-art machines for every goal.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
        <circle cx="18" cy="10" r="5" fill="#d71920"/>
        <path d="M8 30c0-5.523 4.477-10 10-10s10 4.477 10 10" stroke="#d71920" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
        <path d="M14 24l4 4 4-4" stroke="#d71920" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      </svg>
    ),
    title: "Expert Trainers",
    desc: "Certified professionals focused on you.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
        <path d="M18 6C18 6 7 11 7 20a11 11 0 0 0 22 0C29 11 18 6 18 6Z" fill="#d71920" opacity="0.2" stroke="#d71920" strokeWidth="2"/>
        <path d="M13 19l3 3 7-7" stroke="#d71920" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Personalized Plans",
    desc: "Tailored workouts and nutrition guidance.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
        <circle cx="18" cy="14" r="7" stroke="#d71920" strokeWidth="2" fill="none"/>
        <path d="M11 20l-3 10 10-4 10 4-3-10" stroke="#d71920" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <circle cx="18" cy="14" r="3" fill="#d71920"/>
      </svg>
    ),
    title: "Proven Results",
    desc: "Real people. Real transformations.",
  },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col">

      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/home-hero-section-background-image.jpg"
          alt="Gym interior"
          fill
          priority
          className="object-cover object-top"
        />
        {/* Mobile: full dark overlay. Desktop: gradient left→transparent */}
        <div
          className="absolute inset-0 md:hidden"
          style={{ background: "rgba(5,5,5,0.85)" }}
        />
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background: "linear-gradient(to right, rgba(5,5,5,0.92) 0%, rgba(5,5,5,0.90) 45%, rgba(5,5,5,0) 55%, transparent 100%)",
          }}
        />
      </div>

      {/* Hero Content */}
      <div className="container-custom relative z-10 flex-1 grid grid-cols-1 md:grid-cols-2 items-center pt-32 md:pt-40 pb-12 md:pb-20">

        {/* Left — content */}
        <div className="flex flex-col">
          <h1 className="font-heading text-[clamp(3.5rem,10vw,9rem)] leading-[0.92] uppercase m-0 text-brand-white">
            Stronger
          </h1>
          <h1 className="font-heading text-[clamp(3.5rem,10vw,9rem)] leading-[0.92] uppercase mb-5 md:mb-7 text-brand-red">
            Everyday
          </h1>

          <p className="font-condensed text-xs md:text-sm uppercase tracking-widest text-brand-white opacity-85 mb-8 md:mb-10 leading-relaxed">
            Premium Equipment. Expert Trainers.<br />Real Results.
          </p>

          <div className="flex gap-3 md:gap-4 flex-wrap">
            <Link href="/join" className="btn-primary">
              Join Now &nbsp;→
            </Link>
            <Link href="/services" className="btn-outline">
              View Services
            </Link>
          </div>
        </div>

        {/* Right — empty on desktop, hidden on mobile */}
        <div className="hidden md:block" />
      </div>

      {/* Features Bar */}
      <div className="relative z-10 bg-brand-dark/97 border-t border-brand-border">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {features.map((f, i) => (
              <div
                key={f.title}
                className={`flex items-start gap-3 p-4 md:p-7
                  ${i % 2 !== 1 ? "border-r border-brand-border" : ""}
                  ${i < 2 ? "md:border-r border-brand-border" : ""}
                  ${i === 1 || i === 3 ? "md:border-r-0" : ""}
                  ${i < features.length - 1 ? "md:border-r border-brand-border" : ""}
                  ${i < 2 ? "border-b border-brand-border md:border-b-0" : ""}
                `}
              >
                <div className="shrink-0 mt-0.5">{f.icon}</div>
                <div>
                  <p className="font-condensed text-xs md:text-sm uppercase tracking-wide text-brand-white font-semibold mb-1">
                    {f.title}
                  </p>
                  <p className="text-xs text-brand-muted leading-relaxed m-0 hidden sm:block">
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
