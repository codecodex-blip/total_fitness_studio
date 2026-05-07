import Image from "next/image";
import Link from "next/link";

export default function AboutSection() {
  return (
    <section className="section-black relative overflow-hidden border-t border-brand-border">

      {/* Watermark logo — desktop only */}
      <div className="absolute inset-0 hidden md:flex items-center justify-start pointer-events-none select-none opacity-5">
        <Image
          src="/logo.png"
          alt=""
          width={500}
          height={500}
          className="ml-[-60px]"
          style={{ filter: "brightness(0) invert(1)" }}
        />
      </div>

      <div className="container-custom relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">

        {/* Left — content */}
        <div>
          <p className="red-label mb-4 flex items-center gap-2">
            <span className="inline-block w-1 h-4 bg-brand-red" />
            About Us
          </p>

          <h2 className="heading-section text-brand-white mb-5 md:mb-6">
            More Than<br />A Gym
          </h2>

          <p className="text-brand-muted text-sm md:text-base leading-relaxed mb-8 md:mb-10">
            At Total Fitness Studio, we're more than just a gym. We're a community
            built on strength, discipline, and consistency. Whether you're here to
            build muscle, lose weight, or improve your lifestyle, we've got the
            tools and support to help you achieve your goals.
          </p>

          <Link href="/about" className="btn-primary">
            Learn More &nbsp;→
          </Link>
        </div>

        {/* Right — image with red frame effect */}
        <div className="relative w-full max-w-3xl mt-6 md:mt-0">

          {/* Decorative elements — desktop only to avoid mobile overflow */}
          <div className="hidden md:block absolute -top-5 -left-5 z-0 h-24 w-36 bg-[repeating-linear-gradient(135deg,#d71920_0_3px,transparent_3px_14px)]" />
          <div className="hidden md:block absolute -bottom-5 right-0 z-0 h-16 w-72 bg-[repeating-linear-gradient(135deg,#d71920_0_3px,transparent_3px_14px)]" />
          <div className="hidden md:block absolute -top-5 -right-5 z-0 h-full w-full border-t-[20px] border-r-[20px] border-[#d71920]" />

          {/* Mobile: simple red border accent */}
          <div className="md:hidden absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-brand-red z-20" />
          <div className="md:hidden absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-brand-red z-20" />

          <Image
            src="/about-us-image.jpg"
            alt="Total Fitness Studio gym interior"
            width={700}
            height={500}
            className="relative z-10 aspect-[4/3] w-full object-cover block"
          />
        </div>
      </div>
    </section>
  );
}
