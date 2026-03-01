import Link from "next/link";
import SectionLabel from "@/components/ui/SectionLabel";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { SERVICES } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-28 px-5 md:px-10 bg-cream">
      <div className="max-w-7xl mx-auto">
        <SectionLabel>What We Do</SectionLabel>

        <h2 className="font-fraunces font-black text-4xl md:text-5xl text-forest leading-tight tracking-tight mb-16 max-w-xl">
          Solar Solutions Built for Your Home
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => (
            <RevealOnScroll key={service.title} delay={i * 80}>
              <article
                className="group relative h-full flex flex-col rounded-2xl border border-black/5 bg-white p-8
                transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-2xl overflow-hidden"
              >
                {/* Accent gradient bar */}
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-[3px] bar-gradient opacity-0 
                  group-hover:opacity-100 transition-opacity duration-300"
                />

                {/* Title */}
                <h3 className="font-fraunces font-bold text-xl text-forest mb-3">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-muted text-sm leading-relaxed flex-1">
                  {service.description}
                </p>

                {/* CTA */}
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-1.5 mt-6 text-sm font-semibold text-forest group/link"
                >
                  Learn more
                  <span className="transition-transform duration-200 group-hover/link:translate-x-1">
                    →
                  </span>
                </Link>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
