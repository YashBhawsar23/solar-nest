// import Link from "next/link";
// import SectionLabel from "@/components/ui/SectionLabel";
// import RevealOnScroll from "@/components/ui/RevealOnScroll";
// import { SERVICES } from "@/lib/data";

// export default function Services() {
//   return (
//     <section id="services" className="py-28 px-5 md:px-10 bg-cream">
//       <div className="max-w-7xl mx-auto">
//         <SectionLabel>What We Do</SectionLabel>
//         <h2 className="font-fraunces font-black text-4xl md:text-5xl text-forest leading-tight tracking-tight mb-16 max-w-xl">
//           Solar Solutions Built for Your Home
//         </h2>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {SERVICES.map((service, i) => (
//             <RevealOnScroll key={service.title} delay={i * 80}>
//               <div className="group bg-white rounded-2xl p-8 border border-black/5 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden h-full flex flex-col">
//                 {/* Top accent bar */}
//                 <div className="absolute top-0 left-0 right-0 h-[3px] bar-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

//                 <div className="text-4xl mb-4">{service.icon}</div>
//                 <h3 className="font-fraunces font-bold text-xl text-forest mb-3">
//                   {service.title}
//                 </h3>
//                 <p className="text-muted text-sm leading-relaxed flex-1">
//                   {service.description}
//                 </p>
//                 <Link
//                   href="#contact"
//                   className="inline-flex items-center gap-1.5 text-forest-light text-sm font-semibold mt-5 group/link hover:gap-3 transition-all duration-200"
//                 >
//                   Learn more
//                   <span className="transition-transform duration-200 group-hover/link:translate-x-1">→</span>
//                 </Link>
//               </div>
//             </RevealOnScroll>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// Type 2

// import Link from "next/link";
// import SectionLabel from "@/components/ui/SectionLabel";
// import RevealOnScroll from "@/components/ui/RevealOnScroll";
// import { SERVICES } from "@/lib/data";

// export default function Services() {
//   return (
//     <section
//       id="services"
//       className="py-24 md:py-28 px-5 md:px-10 bg-cream"
//       aria-labelledby="services-heading"
//     >
//       <div className="max-w-7xl mx-auto">
//         <SectionLabel>What We Do</SectionLabel>

//         <h2
//           id="services-heading"
//           className="font-fraunces font-black text-4xl md:text-5xl text-forest leading-tight tracking-tight mb-14 md:mb-16 max-w-xl"
//         >
//           Solar Solutions Built for Your Home
//         </h2>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {SERVICES.map((service, i) => (
//             <RevealOnScroll key={service.title ?? i} delay={i * 80}>
//               <article
//                 className="group relative h-full flex flex-col rounded-2xl border border-black/5 bg-white p-7 md:p-8
//                            transition-all duration-300 ease-out
//                            motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-2xl
//                            focus-within:-translate-y-1 focus-within:shadow-2xl overflow-hidden"
//               >
//                 {/* Accent gradient bar */}
//                 <span
//                   aria-hidden
//                   className="pointer-events-none absolute inset-x-0 top-0 h-[3px] opacity-0
//                              group-hover:opacity-100 transition-opacity duration-300 bar-gradient"
//                 />

//                 {/* Icon */}
//                 <div className="mb-4 w-12 h-12 rounded-xl bg-sun/10 border border-sun/20 grid place-items-center text-2xl">
//                   {service.icon}
//                 </div>

//                 {/* Title */}
//                 <h3 className="font-fraunces font-bold text-xl text-forest mb-3">
//                   {service.title}
//                 </h3>

//                 {/* Description */}
//                 <p className="text-muted text-sm leading-relaxed flex-1">
//                   {service.description}
//                 </p>

//                 {/* CTA */}
//                 <Link
//                   href="#contact"
//                   className="inline-flex items-center gap-1.5 mt-6 text-sm font-semibold text-forest
//                              focus:outline-none focus-visible:ring-2 focus-visible:ring-sun focus-visible:ring-offset-2
//                              transition-all duration-200 group/link"
//                 >
//                   <span className="relative">
//                     Learn more
//                     <span className="absolute left-0 -bottom-0.5 w-0 h-[2px] bg-sun transition-all duration-300 group-hover/link:w-full" />
//                   </span>
//                   <span className="transition-transform duration-200 group-hover/link:translate-x-1">
//                     →
//                   </span>
//                 </Link>
//               </article>
//             </RevealOnScroll>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// Type 3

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
