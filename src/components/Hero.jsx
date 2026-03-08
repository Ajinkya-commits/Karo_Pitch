export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background gradient orbs */}
      <div className="glow-orb w-[600px] h-[600px] bg-primary-600 top-[-200px] left-[-200px] animate-pulse-glow" />
      <div
        className="glow-orb w-[500px] h-[500px] bg-accent-500 bottom-[-100px] right-[-100px] animate-pulse-glow"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="glow-orb w-[300px] h-[300px] bg-primary-400 top-[40%] right-[20%] animate-pulse-glow"
        style={{ animationDelay: "1s" }}
      />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary-500/30 bg-primary-500/10 text-primary-300 text-sm font-medium mb-8 animate-float">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Now Accepting Applications — Season 1
        </div>

        {/* Headline */}
        <h1 className="font-heading font-extrabold text-5xl sm:text-6xl lg:text-7xl leading-tight mb-6">
          <span className="text-white">Pitch Your Startup to</span>
          <br />
          <span className="gradient-text">India&apos;s Top Investors</span>
        </h1>

        {/* Subtext */}
        <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Karo Pitch is India&apos;s most accessible platform where founders
          from Tier-2, Tier-3 cities and Bharat can pitch their startups,
          connect with investors, and raise funding.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <a href="#apply" className="btn-primary text-lg py-4 px-8">
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
            Apply to Pitch
          </a>
          <a href="#startups" className="btn-secondary text-lg py-4 px-8">
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            Explore Startups
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {[
            { number: "500+", label: "Applications" },
            { number: "50+", label: "Investors" },
            { number: "₹10Cr+", label: "Funding Pool" },
            { number: "6", label: "Cities" },
          ].map((stat) => (
            <div key={stat.label} className="glass-card p-4 text-center">
              <div className="font-heading font-bold text-2xl text-white">
                {stat.number}
              </div>
              <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-950 to-transparent" />
    </section>
  );
}
