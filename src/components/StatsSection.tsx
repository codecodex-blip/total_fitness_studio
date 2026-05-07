const stats = [
  {
    value: "1000+",
    label: "Happy Members",
    icon: (
      <svg width="40" height="40" viewBox="0 0 48 48" fill="none">
        <circle cx="16" cy="14" r="6" fill="white"/>
        <circle cx="32" cy="14" r="6" fill="white"/>
        <circle cx="24" cy="16" r="7" fill="white"/>
        <path d="M4 38c0-6 5-10 12-10" stroke="white" strokeWidth="3" strokeLinecap="round" fill="none"/>
        <path d="M44 38c0-6-5-10-12-10" stroke="white" strokeWidth="3" strokeLinecap="round" fill="none"/>
        <path d="M10 40c0-7.732 6.268-14 14-14s14 6.268 14 14" stroke="white" strokeWidth="3" strokeLinecap="round" fill="none"/>
      </svg>
    ),
  },
  {
    value: "10+",
    label: "Expert Trainers",
    icon: (
      <svg width="40" height="40" viewBox="0 0 48 48" fill="none">
        <path d="M24 4l4 12h13l-10.5 7.5 4 12L24 28l-10.5 7.5 4-12L7 16h13L24 4z" fill="white"/>
        <path d="M16 40h16M20 44h8" stroke="white" strokeWidth="3" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    value: "5+",
    label: "Years of Excellence",
    icon: (
      <svg width="40" height="40" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="18" stroke="white" strokeWidth="3" fill="none"/>
        <path d="M24 12v12l8 8" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    value: "98%",
    label: "Satisfaction Rate",
    icon: (
      <svg width="40" height="40" viewBox="0 0 48 48" fill="none">
        <rect x="6" y="28" width="8" height="14" rx="1" fill="white"/>
        <rect x="20" y="18" width="8" height="24" rx="1" fill="white"/>
        <rect x="34" y="8" width="8" height="34" rx="1" fill="white"/>
      </svg>
    ),
  },
];

export default function StatsSection() {
  return (
    <section className="bg-brand-red">
      <div className="container-custom">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center justify-center gap-2 md:gap-3 py-8 md:py-12 text-center
                ${i === 0 ? "border-r border-red-800" : ""}
                ${i === 1 ? "lg:border-r border-red-800" : ""}
                ${i === 2 ? "border-r border-red-800 border-t border-red-800 lg:border-t-0" : ""}
                ${i === 3 ? "border-t border-red-800 lg:border-t-0" : ""}
              `}
            >
              <div>{stat.icon}</div>
              <div className="font-heading text-4xl md:text-5xl lg:text-6xl text-white leading-none">
                {stat.value}
              </div>
              <div className="font-condensed text-[0.6rem] md:text-xs uppercase tracking-widest text-white opacity-90">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
