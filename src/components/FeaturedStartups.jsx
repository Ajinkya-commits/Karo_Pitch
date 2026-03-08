const startups = [
  {
    name: "FreshBasket",
    category: "D2C / AgriTech",
    description:
      "Farm-to-table organic produce delivered within 24 hours across Tier-2 cities.",
    raised: "₹50L",
    stage: "Pre-Seed",
    color: "from-green-500 to-emerald-600",
  },
  {
    name: "SkillBridge",
    category: "EdTech / SaaS",
    description:
      "Vernacular-first skill development platform for blue-collar workers in Bharat.",
    raised: "₹1.2Cr",
    stage: "Seed",
    color: "from-blue-500 to-cyan-600",
  },
  {
    name: "CraftLoom",
    category: "Manufacturing / D2C",
    description:
      "Empowering artisans with modern manufacturing tools and global marketplace access.",
    raised: "₹75L",
    stage: "Pre-Seed",
    color: "from-amber-500 to-orange-600",
  },
  {
    name: "MedVault",
    category: "HealthTech",
    description:
      "AI-powered health records management for small clinics and hospitals in rural India.",
    raised: "₹2Cr",
    stage: "Seed",
    color: "from-rose-500 to-pink-600",
  },
  {
    name: "LogiFleet",
    category: "Logistics / MSME",
    description:
      "Smart fleet management and logistics optimization for mid-size transport businesses.",
    raised: "₹90L",
    stage: "Pre-Seed",
    color: "from-purple-500 to-violet-600",
  },
  {
    name: "BharatPay",
    category: "FinTech",
    description:
      "UPI-powered micro-lending and digital payments for rural merchants and kirana stores.",
    raised: "₹3Cr",
    stage: "Series A",
    color: "from-indigo-500 to-blue-600",
  },
];

export default function FeaturedStartups() {
  return (
    <section id="startups" className="relative py-24 overflow-hidden">
      <div className="glow-orb w-[400px] h-[400px] bg-accent-500 top-[20%] right-[-100px] animate-pulse-glow" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <span className="text-primary-400 font-semibold text-sm uppercase tracking-wider">
            Discover
          </span>
          <h2 className="font-heading font-bold text-4xl sm:text-5xl text-white mt-3">
            Featured <span className="gradient-text">Startups</span>
          </h2>
          <p className="text-gray-400 text-lg mt-4 max-w-2xl mx-auto">
            Meet some of the exciting startups that have pitched on Karo Pitch.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {startups.map((startup, i) => (
            <div
              key={startup.name}
              className="reveal"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="glass-card overflow-hidden h-full group cursor-default">
                {/* Color bar */}
                <div className={`h-1 bg-gradient-to-r ${startup.color}`} />

                <div className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-heading font-bold text-white text-xl group-hover:text-primary-300 transition-colors">
                        {startup.name}
                      </h3>
                      <span className="text-sm text-gray-500 mt-0.5 block">
                        {startup.category}
                      </span>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary-500/10 text-primary-300 border border-primary-500/20">
                      {startup.stage}
                    </span>
                  </div>

                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {startup.description}
                  </p>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-glass-border">
                    <div>
                      <span className="text-gray-500 text-xs">Raised</span>
                      <div className="font-heading font-bold text-white">
                        {startup.raised}
                      </div>
                    </div>
                    <button className="text-primary-400 text-sm font-medium hover:text-primary-300 transition-colors flex items-center gap-1">
                      View Details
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
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
