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

"use client";

import { useState, FormEvent } from "react";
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

export default function Contact() {
  const [form, setForm] = useState<FormData>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validate = () => {
    if (form.phone.trim().length < 10) {
      return "Please enter a valid phone number.";
    }
    return null;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      // Replace with real API endpoint later
      await new Promise((r) => setTimeout(r, 1200));
      setSubmitted(true);
      setForm(INITIAL_FORM);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-28 px-5 md:px-10 bg-cream">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
        {/* Left: Info */}
        <RevealOnScroll>
          <SectionLabel>Get in Touch</SectionLabel>
          <h2 className="font-fraunces font-black text-4xl md:text-5xl text-forest leading-tight tracking-tight mb-4">
            Get Your Free Solar Assessment
          </h2>
          <p className="text-muted leading-relaxed mb-10">
            Fill the form and our solar expert will contact you within 24 hours
            for a free site assessment and customised quote — no obligations.
          </p>
        </RevealOnScroll>

        {/* Right: Form */}
        <RevealOnScroll delay={150}>
          {submitted ? (
            <div
              role="status"
              aria-live="polite"
              className="bg-white rounded-2xl border border-black/5 p-10 text-center flex flex-col items-center gap-4"
            >
              <div className="text-5xl">✅</div>
              <h3 className="font-fraunces font-bold text-2xl text-forest">
                Request Received!
              </h3>
              <p className="text-muted">
                Our solar expert will contact you within 24 hours for your free
                site assessment.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl border border-black/5 p-8 flex flex-col gap-5"
            >
              {/* Name Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  name="firstName"
                  placeholder="First Name"
                  value={form.firstName}
                  onChange={handleChange}
                  required
                  autoFocus
                  className="px-4 py-3 rounded-xl border border-black/12 text-sm outline-none focus:border-forest-light"
                />
                <input
                  name="lastName"
                  placeholder="Last Name"
                  value={form.lastName}
                  onChange={handleChange}
                  required
                  className="px-4 py-3 rounded-xl border border-black/12 text-sm outline-none focus:border-forest-light"
                />
              </div>

              {/* Phone */}
              <input
                name="phone"
                type="tel"
                placeholder="Phone Number *"
                value={form.phone}
                onChange={handleChange}
                required
                className="px-4 py-3 rounded-xl border border-black/12 text-sm outline-none focus:border-forest-light"
              />

              {/* Email */}
              <input
                name="email"
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                className="px-4 py-3 rounded-xl border border-black/12 text-sm outline-none focus:border-forest-light"
              />

              {/* System Size */}
              <select
                name="systemSize"
                value={form.systemSize}
                onChange={handleChange}
                className="px-4 py-3 rounded-xl border border-black/12 text-sm outline-none focus:border-forest-light bg-white"
              >
                <option value="">-- Select estimated size --</option>
                <option>1–2 kW (Small home / apartment)</option>
                <option>3–5 kW (Medium home)</option>
                <option>6–10 kW (Large home)</option>
                <option>10 kW+ (Very large / commercial)</option>
                <option>Not sure — need assessment</option>
              </select>

              {/* Message */}
              <textarea
                name="message"
                rows={4}
                placeholder="Tell us about your home, electricity bill, or any questions..."
                value={form.message}
                onChange={handleChange}
                className="px-4 py-3 rounded-xl border border-black/12 text-sm outline-none focus:border-forest-light resize-none"
              />

              {error && <p className="text-red-500 text-sm">{error}</p>}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-forest text-white font-semibold py-4 rounded-full hover:bg-forest-light transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-60"
              >
                {loading ? "Submitting..." : "☀️ Request Free Quote"}
              </button>
            </form>
          )}
        </RevealOnScroll>
      </div>
    </section>
  );
}
