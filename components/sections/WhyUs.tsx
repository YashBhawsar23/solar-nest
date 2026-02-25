import SectionLabel from "@/components/ui/SectionLabel";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { FEATURES, SAVINGS_BARS } from "@/lib/data";

export default function WhyUs() {
  return (
    <section
      id="why"
      className="py-28 px-5 md:px-10 bg-forest-mid"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Left: Text */}
        <RevealOnScroll>
          <SectionLabel light>Why SolarNest</SectionLabel>
          <h2 className="font-fraunces font-black text-4xl md:text-5xl text-white leading-tight tracking-tight mb-5">
            We Don&apos;t Just Sell Panels. We Build Energy Freedom.
          </h2>
          <p className="text-white/55 leading-relaxed mb-10">
            Over a decade of experience, 5,000+ happy homes, and a team of
            MNRE-certified engineers — we make solar accessible, affordable, and
            truly worry-free.
          </p>

          <div className="flex flex-col gap-6">
            {FEATURES.map((feature) => (
              <div key={feature.title} className="flex gap-4 items-start">
                <div className="w-11 h-11 rounded-xl bg-sun/10 border border-sun/20 grid place-items-center text-xl flex-shrink-0">
                  {feature.icon}
                </div>
                <div>
                  <h4 className="font-fraunces font-bold text-white mb-1">
                    {feature.title}
                  </h4>
                  <p className="text-white/50 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>

        {/* Right: Savings Visual */}
        <RevealOnScroll delay={150}>
          <div className="rounded-3xl border border-sun/15 bg-gradient-to-br from-forest to-forest-mid p-8">
            {/* Savings Card */}
            <div className="bg-sun/10 border border-sun/25 rounded-2xl p-6 mb-6">
              <p className="text-white/45 text-xs uppercase tracking-widest mb-1.5">
                Estimated Monthly Savings
              </p>
              <div className="font-fraunces font-black text-5xl text-sun leading-none">
                ₹4,200
              </div>
              <p className="text-white/40 text-sm mt-1.5">
                Based on 3kW system for average home
              </p>
            </div>

            {/* Bar Chart */}
            <p className="text-white/35 text-xs uppercase tracking-widest mb-4">
              Bill Reduction by System Size
            </p>
            <div className="flex flex-col gap-3.5">
              {SAVINGS_BARS.map((bar) => (
                <div key={bar.label} className="flex items-center gap-3">
                  <span className="text-white/45 text-sm w-12">{bar.label}</span>
                  <div className="flex-1 h-2 bg-white/8 rounded-full overflow-hidden">
                    <div
                      className="h-full bar-gradient rounded-full transition-all duration-1000"
                      style={{ width: `${bar.value}%` }}
                    />
                  </div>
                  <span className="text-white text-sm font-semibold w-10 text-right">
                    {bar.value}%
                  </span>
                </div>
              ))}
            </div>

            {/* Eco Badge */}
            <div className="mt-6 p-4 rounded-xl bg-forest-bright/8 border border-forest-bright/20">
              <p className="text-forest-bright text-xs font-semibold mb-1">
                🌿 Environmental Impact
              </p>
              <p className="text-white/50 text-sm leading-relaxed">
                A 3kW system offsets ~2.5 tonnes of CO₂/year — equivalent to
                planting 120 trees annually.
              </p>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
