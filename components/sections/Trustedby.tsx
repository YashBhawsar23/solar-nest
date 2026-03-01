// "use client";

// const CLIENTS = [
//   { name: "Gabriel India Limited", abbr: "GIL" },
//   { name: "Tata International Limited", abbr: "TIL" },
//   { name: "Tata Consultancy Services", abbr: "TCS" },
//   { name: "Force Motors", abbr: "FM" },
//   { name: "MG Polyplast", abbr: "MGP" },
// ];

// // Defined at module level with stable keys — server & client render identically
// const MARQUEE_ITEMS = [
//   ...CLIENTS.map((c, i) => ({ ...c, uid: `a-${i}` })),
//   ...CLIENTS.map((c, i) => ({ ...c, uid: `b-${i}` })),
//   ...CLIENTS.map((c, i) => ({ ...c, uid: `c-${i}` })),
// ];

// export default function TrustedBy() {
//   return (
//     <section id="trusted-by" className="tb-section">
//       <div className="tb-glow" />
//       <div className="tb-fade-left" />
//       <div className="tb-fade-right" />

//       {/* Heading */}
//       <div className="tb-header">
//         <div className="tb-line" />
//         <span className="tb-label">Trusted By</span>
//         <div className="tb-line right" />
//       </div>

//       {/* Scrolling marquee */}
//       <div className="tb-track-wrap">
//         <div className="tb-track">
//           {MARQUEE_ITEMS.map((client) => (
//             <div className="tb-item" key={client.uid}>
//               <div className="tb-abbr">{client.abbr}</div>
//               <span className="tb-name">{client.name}</span>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Footer strip */}
//       <div className="tb-footer">
//         <div className="tb-dot" />
//         <span className="tb-footer-text">
//           <span className="tb-footer-highlight">India's leading brands</span>{" "}
//           trust SolarNest for clean energy solutions
//         </span>
//         <div className="tb-dot" />
//       </div>
//     </section>
//   );
// }
"use client";

const CLIENTS = [
  { name: "Gabriel India Limited", abbr: "GIL" },
  { name: "Tata International Limited", abbr: "TIL" },
  { name: "Tata Consultancy Services", abbr: "TCS" },
  { name: "Force Motors", abbr: "FM" },
  { name: "MG Polyplast", abbr: "MGP" },
];

// Defined at module level with stable keys — server & client render identically
const MARQUEE_ITEMS = [
  ...CLIENTS.map((c, i) => ({ ...c, uid: `a-${i}` })),
  ...CLIENTS.map((c, i) => ({ ...c, uid: `b-${i}` })),
  ...CLIENTS.map((c, i) => ({ ...c, uid: `c-${i}` })),
];

export default function TrustedBy() {
  return (
    <section id="trusted-by" className="tb-section">
      <div className="tb-glow" />
      <div className="tb-fade-left" />
      <div className="tb-fade-right" />

      {/* Heading */}
      <div className="tb-header">
        <div className="tb-line" />
        <span className="tb-label">Trusted By</span>
        <div className="tb-line right" />
      </div>

      {/* Scrolling marquee */}
      <div className="tb-track-wrap">
        <div className="tb-track">
          {MARQUEE_ITEMS.map((client) => (
            <div className="tb-item" key={client.uid}>
              <div className="tb-abbr">{client.abbr}</div>
              <span className="tb-name">{client.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer strip */}
      <div className="tb-footer">
        <div className="tb-dot" />
        <span className="tb-footer-text">
          <span className="tb-footer-highlight">
            India&apos;s leading brands
          </span>{" "}
          trust SolarNest for clean energy solutions
        </span>
        <div className="tb-dot" />
      </div>
    </section>
  );
}
