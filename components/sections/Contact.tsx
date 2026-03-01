// "use client";

// import { useState, FormEvent } from "react";
// import SectionLabel from "@/components/ui/SectionLabel";
// import RevealOnScroll from "@/components/ui/RevealOnScroll";

// interface FormData {
//   firstName: string;
//   lastName: string;
//   phone: string;
//   email: string;
//   systemSize: string;
//   message: string;
// }

// const INITIAL_FORM: FormData = {
//   firstName: "",
//   lastName: "",
//   phone: "",
//   email: "",
//   systemSize: "",
//   message: "",
// };

// const CONTACT_DETAILS = [
//   { icon: "📞", label: "Call Us", value: "+91 98765 43210" },
//   { icon: "✉️", label: "Email Us", value: "hello@solarnest.in" },
//   { icon: "📍", label: "We Serve", value: "Bhopal, Indore, Jabalpur & all of MP" },
// ];

// const SYSTEM_SIZES = [
//   "1–2 kW (Small home / apartment)",
//   "3–5 kW (Medium home)",
//   "6–10 kW (Large home)",
//   "10 kW+ (Very large / commercial)",
//   "Not sure — need assessment",
// ];

// export default function Contact() {
//   const [form, setForm] = useState<FormData>(INITIAL_FORM);
//   const [submitted, setSubmitted] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
//   ) => {
//     setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
//   };

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setLoading(true);
//     // Simulate API call
//     await new Promise((r) => setTimeout(r, 1200));
//     setLoading(false);
//     setSubmitted(true);
//   };

//   return (
//     <section id="contact" className="py-28 px-5 md:px-10 bg-cream">
//       <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
//         {/* Left: Info */}
//         <RevealOnScroll>
//           <SectionLabel>Get in Touch</SectionLabel>
//           <h2 className="font-fraunces font-black text-4xl md:text-5xl text-forest leading-tight tracking-tight mb-4">
//             Get Your Free Solar Assessment
//           </h2>
//           <p className="text-muted leading-relaxed mb-10">
//             Fill the form and our solar expert will contact you within 24 hours
//             for a free site assessment and customised quote — no obligations.
//           </p>

//           <div className="flex flex-col gap-5">
//             {CONTACT_DETAILS.map((detail) => (
//               <div key={detail.label} className="flex items-center gap-4">
//                 <div className="w-11 h-11 rounded-xl bg-forest-light/10 grid place-items-center text-xl flex-shrink-0">
//                   {detail.icon}
//                 </div>
//                 <div>
//                   <p className="font-semibold text-sm text-forest">{detail.label}</p>
//                   <p className="text-muted text-sm">{detail.value}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </RevealOnScroll>

//         {/* Right: Form */}
//         <RevealOnScroll delay={150}>
//           {submitted ? (
//             <div className="bg-white rounded-2xl border border-black/5 p-10 text-center flex flex-col items-center gap-4">
//               <div className="text-5xl">✅</div>
//               <h3 className="font-fraunces font-bold text-2xl text-forest">
//                 Request Received!
//               </h3>
//               <p className="text-muted">
//                 Our solar expert will contact you within 24 hours for your free
//                 site assessment.
//               </p>
//             </div>
//           ) : (
//             <form
//               onSubmit={handleSubmit}
//               className="bg-white rounded-2xl border border-black/5 p-8 flex flex-col gap-5"
//             >
//               {/* Name Row */}
//               <div className="grid grid-cols-2 gap-4">
//                 <div className="flex flex-col gap-1.5">
//                   <label className="text-sm font-semibold text-forest" htmlFor="firstName">
//                     First Name
//                   </label>
//                   <input
//                     id="firstName"
//                     name="firstName"
//                     type="text"
//                     placeholder="Rajesh"
//                     value={form.firstName}
//                     onChange={handleChange}
//                     required
//                     className="px-4 py-3 rounded-xl border border-black/12 text-sm outline-none focus:border-forest-light transition-colors"
//                   />
//                 </div>
//                 <div className="flex flex-col gap-1.5">
//                   <label className="text-sm font-semibold text-forest" htmlFor="lastName">
//                     Last Name
//                   </label>
//                   <input
//                     id="lastName"
//                     name="lastName"
//                     type="text"
//                     placeholder="Sharma"
//                     value={form.lastName}
//                     onChange={handleChange}
//                     required
//                     className="px-4 py-3 rounded-xl border border-black/12 text-sm outline-none focus:border-forest-light transition-colors"
//                   />
//                 </div>
//               </div>

//               {/* Phone */}
//               <div className="flex flex-col gap-1.5">
//                 <label className="text-sm font-semibold text-forest" htmlFor="phone">
//                   Phone Number *
//                 </label>
//                 <input
//                   id="phone"
//                   name="phone"
//                   type="tel"
//                   placeholder="+91 98765 43210"
//                   value={form.phone}
//                   onChange={handleChange}
//                   required
//                   className="px-4 py-3 rounded-xl border border-black/12 text-sm outline-none focus:border-forest-light transition-colors"
//                 />
//               </div>

//               {/* Email */}
//               <div className="flex flex-col gap-1.5">
//                 <label className="text-sm font-semibold text-forest" htmlFor="email">
//                   Email Address
//                 </label>
//                 <input
//                   id="email"
//                   name="email"
//                   type="email"
//                   placeholder="rajesh@example.com"
//                   value={form.email}
//                   onChange={handleChange}
//                   className="px-4 py-3 rounded-xl border border-black/12 text-sm outline-none focus:border-forest-light transition-colors"
//                 />
//               </div>

//               {/* System Size */}
//               <div className="flex flex-col gap-1.5">
//                 <label className="text-sm font-semibold text-forest" htmlFor="systemSize">
//                   System Size Needed
//                 </label>
//                 <select
//                   id="systemSize"
//                   name="systemSize"
//                   value={form.systemSize}
//                   onChange={handleChange}
//                   className="px-4 py-3 rounded-xl border border-black/12 text-sm outline-none focus:border-forest-light transition-colors bg-white"
//                 >
//                   <option value="">-- Select estimated size --</option>
//                   {SYSTEM_SIZES.map((size) => (
//                     <option key={size} value={size}>
//                       {size}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               {/* Message */}
//               <div className="flex flex-col gap-1.5">
//                 <label className="text-sm font-semibold text-forest" htmlFor="message">
//                   Message (Optional)
//                 </label>
//                 <textarea
//                   id="message"
//                   name="message"
//                   rows={4}
//                   placeholder="Tell us about your home, current electricity bill, or any questions..."
//                   value={form.message}
//                   onChange={handleChange}
//                   className="px-4 py-3 rounded-xl border border-black/12 text-sm outline-none focus:border-forest-light transition-colors resize-none"
//                 />
//               </div>

//               {/* Submit */}
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full bg-forest text-white font-semibold py-4 rounded-full hover:bg-forest-light transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
//               >
//                 {loading ? (
//                   <>
//                     <span className="animate-spin inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />
//                     Submitting...
//                   </>
//                 ) : (
//                   "☀️ Request Free Quote"
//                 )}
//               </button>
//             </form>
//           )}
//         </RevealOnScroll>
//       </div>
//     </section>
//   );
// }

// "use client";

// import { useState, FormEvent } from "react";
// import SectionLabel from "@/components/ui/SectionLabel";
// import RevealOnScroll from "@/components/ui/RevealOnScroll";

// interface FormData {
//   firstName: string;
//   lastName: string;
//   phone: string;
//   email: string;
//   systemSize: string;
//   message: string;
// }

// const INITIAL_FORM: FormData = {
//   firstName: "",
//   lastName: "",
//   phone: "",
//   email: "",
//   systemSize: "",
//   message: "",
// };

// export default function Contact() {
//   const [form, setForm] = useState<FormData>(INITIAL_FORM);
//   const [submitted, setSubmitted] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const handleChange = (
//     e: React.ChangeEvent<
//       HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
//     >,
//   ) => {
//     setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
//   };

//   const validate = () => {
//     if (form.phone.trim().length < 10) {
//       return "Please enter a valid phone number.";
//     }
//     return null;
//   };

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setError(null);

//     const validationError = validate();
//     if (validationError) {
//       setError(validationError);
//       return;
//     }

//     setLoading(true);
//     try {
//       // Replace with real API endpoint later
//       await new Promise((r) => setTimeout(r, 1200));
//       setSubmitted(true);
//       setForm(INITIAL_FORM);
//     } catch (err) {
//       setError("Something went wrong. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <section id="contact" className="py-28 px-5 md:px-10 bg-cream">
//       <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
//         {/* Left: Info */}
//         <RevealOnScroll>
//           <SectionLabel>Get in Touch</SectionLabel>
//           <h2 className="font-fraunces font-black text-4xl md:text-5xl text-forest leading-tight tracking-tight mb-4">
//             Get Your Free Solar Assessment
//           </h2>
//           <p className="text-muted leading-relaxed mb-10">
//             Fill the form and our solar expert will contact you within 24 hours
//             for a free site assessment and customised quote — no obligations.
//           </p>
//         </RevealOnScroll>

//         {/* Right: Form */}
//         <RevealOnScroll delay={150}>
//           {submitted ? (
//             <div
//               role="status"
//               aria-live="polite"
//               className="bg-white rounded-2xl border border-black/5 p-10 text-center flex flex-col items-center gap-4"
//             >
//               <div className="text-5xl">✅</div>
//               <h3 className="font-fraunces font-bold text-2xl text-forest">
//                 Request Received!
//               </h3>
//               <p className="text-muted">
//                 Our solar expert will contact you within 24 hours for your free
//                 site assessment.
//               </p>
//             </div>
//           ) : (
//             <form
//               onSubmit={handleSubmit}
//               className="bg-white rounded-2xl border border-black/5 p-8 flex flex-col gap-5"
//             >
//               {/* Name Row */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <input
//                   name="firstName"
//                   placeholder="First Name"
//                   value={form.firstName}
//                   onChange={handleChange}
//                   required
//                   className="px-4 py-3 rounded-xl border border-black/12 text-sm outline-none focus:border-forest-light"
//                 />
//                 <input
//                   name="lastName"
//                   placeholder="Last Name"
//                   value={form.lastName}
//                   onChange={handleChange}
//                   required
//                   className="px-4 py-3 rounded-xl border border-black/12 text-sm outline-none focus:border-forest-light"
//                 />
//               </div>

//               {/* Phone */}
//               <input
//                 name="phone"
//                 type="tel"
//                 placeholder="Phone Number *"
//                 value={form.phone}
//                 onChange={handleChange}
//                 required
//                 className="px-4 py-3 rounded-xl border border-black/12 text-sm outline-none focus:border-forest-light"
//               />

//               {/* Email */}
//               <input
//                 name="email"
//                 type="email"
//                 placeholder="Email Address"
//                 value={form.email}
//                 onChange={handleChange}
//                 className="px-4 py-3 rounded-xl border border-black/12 text-sm outline-none focus:border-forest-light"
//               />

//               {/* System Size */}
//               <select
//                 name="systemSize"
//                 value={form.systemSize}
//                 onChange={handleChange}
//                 className="px-4 py-3 rounded-xl border border-black/12 text-sm outline-none focus:border-forest-light bg-white"
//               >
//                 <option value="">-- Select estimated size --</option>
//                 <option>1–2 kW (Small home / apartment)</option>
//                 <option>3–5 kW (Medium home)</option>
//                 <option>6–10 kW (Large home)</option>
//                 <option>10 kW+ (Very large / commercial)</option>
//                 <option>Not sure — need assessment</option>
//               </select>

//               {/* Message */}
//               <textarea
//                 name="message"
//                 rows={4}
//                 placeholder="Tell us about your home, electricity bill, or any questions..."
//                 value={form.message}
//                 onChange={handleChange}
//                 className="px-4 py-3 rounded-xl border border-black/12 text-sm outline-none focus:border-forest-light resize-none"
//               />

//               {error && <p className="text-red-500 text-sm">{error}</p>}

//               {/* Submit */}
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full bg-forest text-white font-semibold py-4 rounded-full hover:bg-forest-light transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-60"
//               >
//                 {loading ? "Submitting..." : "☀️ Request Free Quote"}
//               </button>
//             </form>
//           )}
//         </RevealOnScroll>
//       </div>
//     </section>
//   );
// }

"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import SectionLabel from "@/components/ui/SectionLabel";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

interface FormData {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  systemSize: string;
  message: string;
}

const INITIAL_FORM: FormData = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  systemSize: "",
  message: "",
};

// ── Replace these with your real details ──────────────────────────────────────
const WHATSAPP_NUMBER = "919522244453"; // Country code + number, no spaces
const WHATSAPP_MESSAGE =
  "Hi! I'm interested in solar panel installation for my home. Can you help?";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

// Google Maps embed URL — replace the src with your actual office location.
// To get yours: Google Maps → your location → Share → Embed a map → copy the src URL
const GOOGLE_MAPS_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3681.4768817592494!2d75.8752840741832!3d22.673284779420126!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fd5d8d14cf77%3A0xa858bde2df94a66c!2sAdhira%20Solar!5e0!3m2!1sen!2sin!4v1772397295225!5m2!1sen!2sin";
// ─────────────────────────────────────────────────────────────────────────────

const CONTACT_DETAILS = [
  {
    icon: "📞",
    label: "Call Us",
    value: "+91 95222 44453",
    href: "tel:+919522244453",
  },
  {
    icon: "✉️",
    label: "Email Us",
    value: "hello@solarnest.in",
    href: "mailto:hello@solarnest.in",
  },
  {
    icon: "📍",
    label: "We Serve",
    value: " Indore, Bhopal, Jabalpur & all of MP",
    href: null,
  },
];

const SYSTEM_SIZES = [
  "1–2 kW (Small home / apartment)",
  "3–5 kW (Medium home)",
  "6–10 kW (Large home)",
  "10 kW+ (Very large / commercial)",
  "Not sure — need assessment",
];

export default function Contact() {
  const [form, setForm] = useState<FormData>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call — replace with your real endpoint
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-28 px-5 md:px-10 bg-cream">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
        {/* ── LEFT: Info panel ── */}
        <RevealOnScroll>
          <SectionLabel>Get in Touch</SectionLabel>
          <h2 className="font-fraunces font-black text-4xl md:text-5xl text-forest leading-tight tracking-tight mb-4">
            Get Your Free Solar Assessment
          </h2>
          <p className="text-muted leading-relaxed mb-8">
            Fill the form and our solar expert will contact you within 24 hours
            for a free site assessment and customised quote — no obligations.
          </p>

          {/* Contact details */}
          <div className="flex flex-col gap-4 mb-8">
            {CONTACT_DETAILS.map((detail) => (
              <div key={detail.label} className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-forest-light/10 grid place-items-center text-xl flex-shrink-0">
                  {detail.icon}
                </div>
                <div>
                  <p className="font-semibold text-sm text-forest">
                    {detail.label}
                  </p>
                  {detail.href ? (
                    <a
                      href={detail.href}
                      className="text-muted text-sm hover:text-forest-light transition-colors"
                    >
                      {detail.value}
                    </a>
                  ) : (
                    <p className="text-muted text-sm">{detail.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* WhatsApp CTA */}
          <Link
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 w-full bg-[#25D366]/10 hover:bg-[#25D366]/18 border border-[#25D366]/25 hover:border-[#25D366]/50 text-[#25D366] px-5 py-4 rounded-2xl font-medium transition-all duration-200 mb-8"
          >
            {/* WhatsApp SVG */}
            <span className="w-9 h-9 rounded-xl bg-[#25D366]/15 flex items-center justify-center flex-shrink-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </span>
            <div>
              <p className="font-semibold text-sm leading-tight">
                Connect via WhatsApp
              </p>
              <p className="text-[#25D366]/60 text-xs mt-0.5">
                Chat with us instantly — we reply within minutes
              </p>
            </div>
            <span className="ml-auto transition-transform duration-200 group-hover:translate-x-1 text-[#25D366]/50">
              →
            </span>
          </Link>

          {/* Google Maps embed */}
          <div className="rounded-2xl overflow-hidden border border-black/8 shadow-sm">
            <div className="bg-forest/5 px-4 py-3 flex items-center gap-2 border-b border-black/6">
              <span className="text-base">📍</span>
              <div>
                <p className="font-semibold text-xs text-forest">Our Office</p>
                <p className="text-muted text-xs">Indore, Madhya Pradesh</p>
              </div>
              <Link
                href="https://maps.google.com/?q=Bhopal,Madhya+Pradesh"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto text-xs text-forest-light hover:underline font-medium"
              >
                Open in Maps →
              </Link>
            </div>
            <iframe
              src={GOOGLE_MAPS_EMBED}
              width="100%"
              height="220"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="SolarNest Office Location"
            />
          </div>
        </RevealOnScroll>

        {/* ── RIGHT: Form ── */}
        <RevealOnScroll delay={150}>
          {submitted ? (
            <div className="bg-white rounded-2xl border border-black/5 p-10 text-center flex flex-col items-center gap-4">
              <div className="text-5xl">✅</div>
              <h3 className="font-fraunces font-bold text-2xl text-forest">
                Request Received!
              </h3>
              <p className="text-muted">
                Our solar expert will contact you within 24 hours for your free
                site assessment.
              </p>
              <Link
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 bg-[#25D366]/10 border border-[#25D366]/25 text-[#25D366] px-5 py-2.5 rounded-full text-sm font-medium transition-all hover:bg-[#25D366]/20"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Or chat with us on WhatsApp
              </Link>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl border border-black/5 p-8 flex flex-col gap-5"
            >
              {/* Name Row */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    className="text-sm font-semibold text-forest"
                    htmlFor="firstName"
                  >
                    First Name
                  </label>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    placeholder="Rajesh"
                    value={form.firstName}
                    onChange={handleChange}
                    required
                    className="px-4 py-3 rounded-xl border border-black/12 text-sm outline-none focus:border-forest-light transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    className="text-sm font-semibold text-forest"
                    htmlFor="lastName"
                  >
                    Last Name
                  </label>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    placeholder="Sharma"
                    value={form.lastName}
                    onChange={handleChange}
                    required
                    className="px-4 py-3 rounded-xl border border-black/12 text-sm outline-none focus:border-forest-light transition-colors"
                  />
                </div>
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-1.5">
                <label
                  className="text-sm font-semibold text-forest"
                  htmlFor="phone"
                >
                  Phone Number *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  className="px-4 py-3 rounded-xl border border-black/12 text-sm outline-none focus:border-forest-light transition-colors"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label
                  className="text-sm font-semibold text-forest"
                  htmlFor="email"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="rajesh@example.com"
                  value={form.email}
                  onChange={handleChange}
                  className="px-4 py-3 rounded-xl border border-black/12 text-sm outline-none focus:border-forest-light transition-colors"
                />
              </div>

              {/* System Size */}
              <div className="flex flex-col gap-1.5">
                <label
                  className="text-sm font-semibold text-forest"
                  htmlFor="systemSize"
                >
                  System Size Needed
                </label>
                <select
                  id="systemSize"
                  name="systemSize"
                  value={form.systemSize}
                  onChange={handleChange}
                  className="px-4 py-3 rounded-xl border border-black/12 text-sm outline-none focus:border-forest-light transition-colors bg-white"
                >
                  <option value="">-- Select estimated size --</option>
                  {SYSTEM_SIZES.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label
                  className="text-sm font-semibold text-forest"
                  htmlFor="message"
                >
                  Message (Optional)
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Tell us about your home, current electricity bill, or any questions..."
                  value={form.message}
                  onChange={handleChange}
                  className="px-4 py-3 rounded-xl border border-black/12 text-sm outline-none focus:border-forest-light transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-forest text-white font-semibold py-4 rounded-full hover:bg-forest-light transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="animate-spin inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />
                    Submitting...
                  </>
                ) : (
                  "☀️ Request Free Quote"
                )}
              </button>

              {/* Divider */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-black/6" />
                <span className="text-xs text-muted">or</span>
                <div className="flex-1 h-px bg-black/6" />
              </div>

              {/* WhatsApp quick action inside form */}
              <Link
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2.5 bg-[#25D366]/8 hover:bg-[#25D366]/15 border border-[#25D366]/20 hover:border-[#25D366]/40 text-[#25D366] py-3.5 rounded-xl text-sm font-semibold transition-all duration-200"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Chat instantly on WhatsApp
              </Link>

              {/* Submit */}
              {/* <button
                type="submit"
                disabled={loading}
                className="w-full bg-forest text-white font-semibold py-4 rounded-full hover:bg-forest-light transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="animate-spin inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />
                    Submitting...
                  </>
                ) : (
                  "☀️ Request Free Quote"
                )}
              </button> */}
            </form>
          )}
        </RevealOnScroll>
      </div>
    </section>
  );
}
