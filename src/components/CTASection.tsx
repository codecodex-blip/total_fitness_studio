import Image from "next/image";
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden">

      {/* Background image */}
      <Image
        src="/cta-image.jpg"
        alt="CTA background"
        fill
        className="object-cover object-center"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/25" />

      {/* Top red accent line */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-brand-red" />

      <div className="container-custom relative z-10 py-24 flex flex-col items-center text-center">

        <p className="red-label mb-5">Limited Spots Available</p>

        <h2
          className="font-heading uppercase text-brand-white mb-2 leading-none"
          style={{ fontSize: "clamp(3rem, 8vw, 7rem)" }}
        >
          Ready To
        </h2>
        <h2
          className="font-heading uppercase leading-none mb-8"
          style={{ fontSize: "clamp(3rem, 8vw, 7rem)", color: "var(--color-brand-red)" }}
        >
          Transform?
        </h2>

        <p className="font-condensed text-sm uppercase tracking-widest text-brand-muted mb-12 max-w-lg leading-relaxed">
          Join Total Fitness Studio today and take the first step toward the strongest version of yourself.
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/join" className="btn-primary" style={{ fontSize: "0.9rem", padding: "16px 36px" }}>
            Join Now &nbsp;→
          </Link>
          <Link href="/contact" className="btn-outline" style={{ fontSize: "0.9rem", padding: "16px 36px" }}>
            Contact Us
          </Link>
        </div>

      </div>

      {/* Bottom red accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-brand-red" />

    </section>
  );
}
