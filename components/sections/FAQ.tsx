// "use client";

// import { useState } from "react";
// import { Plus } from "lucide-react";
// import SectionLabel from "@/components/ui/SectionLabel";
// import { FAQS } from "@/lib/data";

// export default function FAQ() {
//   const [openIndex, setOpenIndex] = useState<number | null>(null);

//   const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

//   return (
//     <section id="faq" className="py-28 px-5 md:px-10 bg-forest">
//       <div className="max-w-3xl mx-auto">
//         <SectionLabel light>Common Questions</SectionLabel>
//         <h2 className="font-fraunces font-black text-4xl md:text-5xl text-white leading-tight tracking-tight mb-12">
//           Everything You Need to Know
//         </h2>

//         <div className="flex flex-col gap-3">
//           {FAQS.map((faq, i) => {
//             const isOpen = openIndex === i;
//             return (
//               <div
//                 key={faq.question}
//                 className="border border-white/10 rounded-2xl overflow-hidden transition-all duration-200"
//               >
//                 <button
//                   onClick={() => toggle(i)}
//                   className="w-full text-left px-6 py-5 bg-white/4 hover:bg-white/8 flex items-center justify-between gap-4 transition-colors duration-200"
//                 >
//                   <span className="text-white font-medium">{faq.question}</span>
//                   <Plus
//                     size={20}
//                     className={`text-sun flex-shrink-0 transition-transform duration-300 ${
//                       isOpen ? "rotate-45" : ""
//                     }`}
//                   />
//                 </button>

//                 {/* Answer */}
//                 <div
//                   className={`overflow-hidden transition-all duration-400 ease-in-out ${
//                     isOpen ? "max-h-60" : "max-h-0"
//                   }`}
//                 >
//                   <p className="px-6 pb-5 pt-1 text-white/55 text-sm leading-relaxed">
//                     {faq.answer}
//                   </p>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { FAQS } from "@/lib/data";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex((prev) => (prev === i ? null : i));
  };

  return (
    <section id="faq" className="py-28 px-5 md:px-10 bg-forest">
      <div className="max-w-3xl mx-auto">
        <SectionLabel light>Common Questions</SectionLabel>

        <h2 className="font-fraunces font-black text-4xl md:text-5xl text-white leading-tight tracking-tight mb-12">
          Everything You Need to Know
        </h2>

        <div className="flex flex-col gap-3">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            const panelId = `faq-panel-${i}`;
            const buttonId = `faq-button-${i}`;

            return (
              <div
                key={faq.question}
                className="border border-white/10 rounded-2xl overflow-hidden transition-all duration-200"
              >
                <button
                  id={buttonId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(i)}
                  className="w-full text-left px-6 py-5 bg-white/4 hover:bg-white/8 flex items-center justify-between gap-4 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sun"
                >
                  <span className="text-white font-medium">{faq.question}</span>

                  <Plus
                    size={20}
                    className={`text-sun flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-45" : "group-hover:scale-110"
                    }`}
                  />
                </button>

                {/* Answer */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-70"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 pt-1 text-white/55 text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
