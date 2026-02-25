import SectionLabel from "@/components/ui/SectionLabel";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { TESTIMONIALS } from "@/lib/data";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-28 px-5 md:px-10 bg-cream">
      <div className="max-w-7xl mx-auto">
        <SectionLabel>Customer Stories</SectionLabel>
        <h2 className="font-fraunces font-black text-4xl md:text-5xl text-forest leading-tight tracking-tight mb-16 max-w-md">
          Real Homes. Real Savings.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <RevealOnScroll key={t.name} delay={i * 100}>
              <div className="bg-white rounded-2xl p-7 border border-black/5 h-full flex flex-col">
                {/* Quote mark */}
                <div className="font-fraunces text-5xl text-sun leading-none mb-2">
                  &ldquo;
                </div>

                {/* Stars */}
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.rating }).map((_, si) => (
                    <span key={si} className="text-sun text-sm">
                      ★
                    </span>
                  ))}
                </div>

                <p className="text-muted text-sm leading-relaxed flex-1 mb-6">
                  {t.text}
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-sun-light grid place-items-center font-fraunces font-bold text-forest text-sm flex-shrink-0">
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-forest">
                      {t.name}
                    </p>
                    <p className="text-muted text-xs">{t.location}</p>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
