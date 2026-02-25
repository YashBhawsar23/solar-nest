import Button from "@/components/ui/Button";
import { STATS } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen bg-forest flex flex-col items-center justify-center overflow-hidden px-5 pt-20 pb-16"
    >
      {/* Grid Background */}
      <div className="absolute inset-0 hero-grid-bg pointer-events-none" />

      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-sun/15 rounded-full blur-[120px] pointer-events-none" />

      {/* Decorative Sun */}
      <svg
        className="absolute bottom-[-80px] right-[-80px] w-[360px] h-[360px] opacity-[0.06] animate-spin-slow pointer-events-none"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="100" cy="100" r="60" stroke="#F5A623" strokeWidth="2" />
        <circle cx="100" cy="100" r="80" stroke="#F5A623" strokeWidth="1" />
        <circle cx="100" cy="100" r="98" stroke="#F5A623" strokeWidth="0.5" />
        <line x1="100" y1="0" x2="100" y2="200" stroke="#F5A623" strokeWidth="1" />
        <line x1="0" y1="100" x2="200" y2="100" stroke="#F5A623" strokeWidth="1" />
        <line x1="15" y1="15" x2="185" y2="185" stroke="#F5A623" strokeWidth="0.5" />
        <line x1="185" y1="15" x2="15" y2="185" stroke="#F5A623" strokeWidth="0.5" />
      </svg>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto animate-fade-up">
        {/* Badge */}
        <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-sun/30 bg-sun/10 text-sun text-xs font-semibold tracking-widest uppercase">
          ☀️ India&apos;s Trusted Solar Partner
        </div>

        {/* Headline */}
        <h1 className="font-fraunces font-black text-5xl md:text-7xl text-white leading-[1.05] tracking-tight mb-6">
          Power Your Home<br />
          with{" "}
          <em className="text-sun not-italic">Clean Sunlight</em>
        </h1>

        {/* Subtext */}
        <p className="text-white/60 text-lg md:text-xl max-w-xl mx-auto leading-relaxed mb-10">
          Expert solar panel installation for homes across India. Cut electricity
          bills, go green, and get lifetime energy independence — starting today.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-4 justify-center">
          <Button href="#contact" variant="primary">
            Get Free Quote →
          </Button>
          <Button href="#services" variant="outline">
            Explore Services
          </Button>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="relative z-10 mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 text-center animate-fade-up">
        {STATS.map((stat) => (
          <div key={stat.label}>
            <div className="font-fraunces font-black text-3xl md:text-4xl text-sun leading-none">
              {stat.value}
            </div>
            <div className="text-white/40 text-xs mt-1.5 tracking-widest uppercase">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
