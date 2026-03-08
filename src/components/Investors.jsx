const investors = [
  {
    name: "Angel Investors",
    type: "Individual investors backing early-stage startups with capital and mentorship.",
  },
  {
    name: "Venture Capital Firms",
    type: "Institutional VCs looking for high-growth startups to fund at Seed to Series A.",
  },
  {
    name: "Micro VCs",
    type: "Smaller funds focused on pre-seed and seed stage investments in emerging markets.",
  },
  {
    name: "Corporate Investors",
    type: "Strategic corporate arms investing for synergy and innovation partnerships.",
  },
];

export default function Investors() {
  return (
    <section id="investors" className="relative py-24 overflow-hidden">
      <div className="glow-orb w-[500px] h-[500px] bg-primary-600 top-[-100px] left-[30%] animate-pulse-glow" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="glass-card gradient-border p-10 sm:p-14 relative reveal">
          {/* Background decoration */}
          <div className="absolute top-6 right-6 w-20 h-20 rounded-full border border-primary-500/20 animate-pulse" />
          <div
            className="absolute bottom-6 left-6 w-16 h-16 rounded-full border border-accent-500/20 animate-pulse"
            style={{ animationDelay: "1s" }}
          />

          <div className="text-center mb-12">
            <span className="text-accent-400 font-semibold text-sm uppercase tracking-wider">
              Investor Network
            </span>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl text-white mt-3">
              Meet Investors Looking for the{" "}
              <span className="gradient-text">Next Big Startup</span>
            </h2>
            <p className="text-gray-400 text-lg mt-4 max-w-2xl mx-auto">
              Top investors from across India&apos;s ecosystem attend Karo Pitch
              events to discover high-potential startups.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {investors.map((inv, i) => (
              <div
                key={inv.name}
                className="text-center reveal"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                {/* Avatar placeholder */}
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 mx-auto mb-4 flex items-center justify-center text-white font-heading font-bold text-xl">
                  {inv.name.charAt(0)}
                </div>
                <h3 className="font-heading font-semibold text-white">
                  {inv.name}
                </h3>
                <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                  {inv.type}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <a href="#apply" className="btn-secondary">
              Become an Investor Partner
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
