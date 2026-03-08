export default function FinalCTA() {
  return (
    <section id="apply" className="relative py-24 overflow-hidden">
      <div className="glow-orb w-[600px] h-[600px] bg-primary-500 top-[-200px] left-[20%] animate-pulse-glow" />
      <div
        className="glow-orb w-[400px] h-[400px] bg-accent-500 bottom-[-100px] right-[10%] animate-pulse-glow"
        style={{ animationDelay: "2s" }}
      />
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <div className="reveal">
          <div className="glass-card gradient-border p-12 sm:p-16">
            <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center animate-float">
              <svg
                className="w-10 h-10 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"
                />
              </svg>
            </div>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl text-white mb-4">
              Ready to Pitch Your{" "}
              <span className="gradient-text">Startup?</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              Join hundreds of founders who are pitching to India&apos;s top
              investors. Your next round of funding could be just one pitch
              away.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:business@karostartup.com"
                className="btn-primary text-lg py-4 px-10"
              >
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
                Apply Now
              </a>
              <a
                href="mailto:business@karostartup.com?subject=Partnership"
                className="btn-secondary text-lg py-4 px-10"
              >
                Partner With Us
              </a>
            </div>
            <p className="text-gray-500 text-sm mt-8">
              Questions? Email{" "}
              <a
                href="mailto:business@karostartup.com"
                className="text-primary-400 hover:text-primary-300"
              >
                business@karostartup.com
              </a>{" "}
              or call{" "}
              <a
                href="tel:+919315194393"
                className="text-primary-400 hover:text-primary-300"
              >
                9315194393
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
