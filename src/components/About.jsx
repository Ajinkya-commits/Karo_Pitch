export default function About() {
  return (
    <section id="about" className="relative py-24 overflow-hidden">
      <div className="glow-orb w-[400px] h-[400px] bg-primary-700 top-0 right-[-100px] animate-pulse-glow" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div className="reveal">
            <span className="text-primary-400 font-semibold text-sm uppercase tracking-wider">
              About Karo Pitch
            </span>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl text-white mt-3 mb-6">
              Bridging the Gap Between{" "}
              <span className="gradient-text">Bharat&apos;s Founders</span>{" "}
              &amp; Investors
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              Thousands of founders across India are building incredible
              businesses — from innovative D2C brands to groundbreaking SaaS
              products. But many of them, especially from Tier-2 and Tier-3
              cities, lack access to investors, mentorship, and visibility.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              <strong className="text-white">Karo Pitch</strong> bridges this
              gap by creating a structured pitch platform — similar to a
              closed-room investor pitch event — where selected startups present
              their businesses directly to top investors and raise funding.
            </p>

            <div className="flex flex-wrap gap-3">
              {[
                "Structured Pitch Events",
                "Direct Investor Access",
                "Bharat-First Approach",
                "Mentorship Network",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 rounded-full text-sm font-medium border border-primary-500/30 text-primary-300 bg-primary-500/10"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Visual card */}
          <div className="reveal" style={{ transitionDelay: "0.2s" }}>
            <div className="glass-card gradient-border p-8 relative">
              <div className="absolute top-4 right-4 w-3 h-3 rounded-full bg-green-400 animate-pulse" />
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center shrink-0">
                    <svg
                      className="w-6 h-6 text-primary-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-white text-lg">
                      Our Mission
                    </h3>
                    <p className="text-gray-400 mt-1">
                      Build India&apos;s most accessible startup discovery and
                      funding platform for Bharat entrepreneurs.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent-500/20 flex items-center justify-center shrink-0">
                    <svg
                      className="w-6 h-6 text-accent-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-white text-lg">
                      Pan-India Reach
                    </h3>
                    <p className="text-gray-400 mt-1">
                      Connecting founders from every corner of India — metros to
                      small towns — with the right investors.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center shrink-0">
                    <svg
                      className="w-6 h-6 text-green-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-white text-lg">
                      Curated Experience
                    </h3>
                    <p className="text-gray-400 mt-1">
                      Every pitch event is curated to ensure quality deal flow
                      for investors and maximum exposure for founders.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
