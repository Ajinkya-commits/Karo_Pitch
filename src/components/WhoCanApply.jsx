const categories = [
  {
    title: "D2C Brands",
    description:
      "Direct-to-consumer brands disrupting traditional retail with innovative products.",
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
        />
      </svg>
    ),
    color: "text-pink-400",
    bg: "bg-pink-500/20",
  },
  {
    title: "Consumer Startups",
    description:
      "Consumer-facing products solving everyday problems for millions of Indians.",
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"
        />
      </svg>
    ),
    color: "text-blue-400",
    bg: "bg-blue-500/20",
  },
  {
    title: "MSMEs",
    description:
      "Micro, small & medium enterprises driving India's economic backbone.",
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z"
        />
      </svg>
    ),
    color: "text-amber-400",
    bg: "bg-amber-500/20",
  },
  {
    title: "SaaS Startups",
    description:
      "Software-as-a-Service companies building scalable B2B and B2C solutions.",
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z"
        />
      </svg>
    ),
    color: "text-cyan-400",
    bg: "bg-cyan-500/20",
  },
  {
    title: "Manufacturing",
    description:
      "Make-in-India manufacturers innovating in production and supply chain.",
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M11.42 15.17l-5.1-3.06A1.5 1.5 0 005 13.42V20a1.5 1.5 0 001.5 1.5h11A1.5 1.5 0 0019 20v-6.58a1.5 1.5 0 00-.68-1.26l-5.1-3.06a1.5 1.5 0 00-1.64.07zM12 2.25l10 6.5v1.75l-10-6.5-10 6.5v-1.75l10-6.5z"
        />
      </svg>
    ),
    color: "text-orange-400",
    bg: "bg-orange-500/20",
  },
  {
    title: "Bharat-Focused",
    description:
      "Startups solving unique challenges for India's heartland and rural markets.",
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418"
        />
      </svg>
    ),
    color: "text-green-400",
    bg: "bg-green-500/20",
  },
];

export default function WhoCanApply() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <span className="text-primary-400 font-semibold text-sm uppercase tracking-wider">
            Categories
          </span>
          <h2 className="font-heading font-bold text-4xl sm:text-5xl text-white mt-3">
            Who Can <span className="gradient-text">Apply?</span>
          </h2>
          <p className="text-gray-400 text-lg mt-4 max-w-2xl mx-auto">
            We welcome startups from all stages and sectors across India.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <div
              key={cat.title}
              className="reveal"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="glass-card p-6 h-full flex items-start gap-4 group cursor-default">
                <div
                  className={`w-14 h-14 rounded-2xl ${cat.bg} flex items-center justify-center ${cat.color} shrink-0 group-hover:scale-110 transition-transform duration-300`}
                >
                  {cat.icon}
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-white text-lg">
                    {cat.title}
                  </h3>
                  <p className="text-gray-400 text-sm mt-1 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
