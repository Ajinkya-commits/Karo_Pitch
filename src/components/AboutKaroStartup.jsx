import { useState, useEffect, useRef } from "react";

function Counter({ target, label }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const num = parseInt(target.replace(/[^0-9]/g, ""), 10);
          const duration = 2000;
          const step = Math.ceil(num / (duration / 16));
          let current = 0;
          const timer = setInterval(() => {
            current += step;
            if (current >= num) {
              current = num;
              clearInterval(timer);
            }
            setCount(current);
          }, 16);
        }
      },
      { threshold: 0.3 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  const suffix = target.replace(/[0-9]/g, "");

  return (
    <div ref={ref} className="text-center">
      <div className="font-heading font-bold text-4xl sm:text-5xl text-white">
        {count}
        <span className="gradient-text">{suffix}</span>
      </div>
      <div className="text-gray-400 mt-2">{label}</div>
    </div>
  );
}

export default function AboutKaroStartup() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Visual - Stats */}
          <div className="reveal order-2 lg:order-1">
            <div className="glass-card gradient-border p-10">
              <div className="grid grid-cols-2 gap-8">
                <Counter target="5000+" label="Stories Published" />
                <Counter target="500+" label="Founders Impacted" />
                <Counter target="50+" label="Investor Partners" />
                <Counter target="5+" label="Years in Ecosystem" />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="reveal order-1 lg:order-2">
            <span className="text-primary-400 font-semibold text-sm uppercase tracking-wider">
              Our Story
            </span>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl text-white mt-3 mb-6">
              Powered by <span className="gradient-text">KaroStartup</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              <strong className="text-white">KaroStartup</strong> is one of
              India&apos;s largest startup storytelling and media platforms.
              Over the past 5+ years, we have published thousands of founder
              journeys, inspiring entrepreneurs across the country.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              From sharing startup stories to building a massive founder
              community, KaroStartup has been at the forefront of India&apos;s
              startup ecosystem — and now, with{" "}
              <strong className="text-white">Karo Pitch</strong>, we&apos;re
              taking the next step to connect founders with investors and
              funding opportunities.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://karostartup.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-sm"
              >
                Visit KaroStartup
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
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/karo_startup_/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-sm"
              >
                Follow on Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
