import Image from "next/image";
import Link from "next/link";

const programs = [
  {
    title: "Personal Training",
    desc: "1-on-1 coaching tailored to your goals.",
    image: "/program-images/personal-training.jpg",
    href: "/services/personal-training",
  },
  {
    title: "Strength Training",
    desc: "Build power, muscle and endurance.",
    image: "/program-images/strength-training.jpg",
    href: "/services/strength-training",
  },
  {
    title: "Cardio & Cycling",
    desc: "Boost your stamina and burn calories.",
    image: "/program-images/cardio-and-cycling.jpg",
    href: "/services/cardio-cycling",
  },
  {
    title: "Nutrition Plans",
    desc: "Fuel your body. Achieve your goals.",
    image: "/program-images/nutrition-plans.jpg",
    href: "/services/nutrition",
  },
];

export default function ProgramsSection() {
  return (
    <section className="section-dark">
      <div className="container-custom">

        {/* Header */}
        <div className="text-center mb-12">
          <p className="red-label mb-3">Our Programs</p>
          <h2 className="heading-section text-brand-white">
            Train. Transform. Thrive.
          </h2>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {programs.map((program) => (
            <Link
              key={program.title}
              href={program.href}
              className="group relative overflow-hidden block"
              style={{ aspectRatio: "3/4", textDecoration: "none" }}
            >
              {/* Background image */}
              <Image
                src={program.image}
                alt={program.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Dark gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                <h3
                  className="font-heading text-brand-white uppercase leading-tight mb-2"
                  style={{ fontSize: "clamp(1.4rem, 2.5vw, 1.75rem)" }}
                >
                  {program.title}
                </h3>
                <p className="font-condensed text-xs uppercase tracking-widest text-brand-muted mb-4 leading-relaxed">
                  {program.desc}
                </p>
                <span className="text-brand-red text-xl font-bold transition-transform duration-300 group-hover:translate-x-1 inline-block">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
