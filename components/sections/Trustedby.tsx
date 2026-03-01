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
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=Outfit:wght@300;400;500&display=swap');

        .tb-section {
          background: #06090a;
          font-family: 'Outfit', sans-serif;
          padding: 5rem 0;
          position: relative;
          overflow: hidden;
          border-top: 1px solid rgba(255,255,255,0.05);
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }

        /* Subtle horizontal center glow */
        .tb-glow {
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          width: 600px; height: 200px;
          background: radial-gradient(ellipse, rgba(251,191,36,0.07) 0%, transparent 70%);
          pointer-events: none;
        }

        /* Fade edges */
        .tb-fade-left,
        .tb-fade-right {
          position: absolute;
          top: 0; bottom: 0;
          width: 180px;
          z-index: 2;
          pointer-events: none;
        }
        .tb-fade-left {
          left: 0;
          background: linear-gradient(to right, #06090a 20%, transparent);
        }
        .tb-fade-right {
          right: 0;
          background: linear-gradient(to left, #06090a 20%, transparent);
        }

        /* Header */
        .tb-header {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1.5rem;
          margin-bottom: 3.5rem;
          padding: 0 5vw;
        }

        .tb-line {
          flex: 1;
          max-width: 120px;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.12));
        }
        .tb-line.right {
          background: linear-gradient(90deg, rgba(255,255,255,0.12), transparent);
        }

        .tb-label {
          font-family: 'Outfit', sans-serif;
          font-size: 0.72rem;
          font-weight: 500;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.3);
          white-space: nowrap;
        }

        /* Marquee track */
        .tb-track-wrap {
          position: relative;
          overflow: hidden;
        }

        .tb-track {
          display: flex;
          gap: 0;
          width: max-content;
          animation: tb-scroll 28s linear infinite;
        }

        .tb-track:hover {
          animation-play-state: paused;
        }

        @keyframes tb-scroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }

        /* Individual client pill */
        .tb-item {
          display: flex;
          align-items: center;
          gap: 0.9rem;
          padding: 0 3rem;
          border-right: 1px solid rgba(255,255,255,0.06);
          cursor: default;
          transition: opacity 0.25s;
        }

        .tb-item:hover {
          opacity: 1 !important;
        }

        .tb-track:not(:hover) .tb-item {
          opacity: 0.55;
        }

        .tb-item:hover .tb-abbr {
          background: rgba(251,191,36,0.15);
          border-color: rgba(251,191,36,0.4);
          color: #FBBF24;
        }

        .tb-abbr {
          width: 38px; height: 38px;
          border-radius: 10px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          display: grid;
          place-items: center;
          font-family: 'Syne', sans-serif;
          font-size: 0.6rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          color: rgba(255,255,255,0.5);
          flex-shrink: 0;
          transition: background 0.25s, border-color 0.25s, color 0.25s;
        }

        .tb-name {
          font-family: 'Syne', sans-serif;
          font-size: 1rem;
          font-weight: 600;
          color: rgba(255,255,255,0.65);
          white-space: nowrap;
          letter-spacing: -0.01em;
          transition: color 0.25s;
        }

        .tb-item:hover .tb-name {
          color: #fff;
        }

        /* Bottom count strip */
        .tb-footer {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.6rem;
          margin-top: 3rem;
          padding: 0 5vw;
        }

        .tb-dot {
          width: 4px; height: 4px;
          border-radius: 50%;
          background: rgba(251,191,36,0.5);
        }

        .tb-footer-text {
          font-size: 0.75rem;
          color: rgba(255,255,255,0.2);
          letter-spacing: 0.08em;
        }

        .tb-footer-highlight {
          color: rgba(251,191,36,0.6);
          font-weight: 500;
        }
      `}</style>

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
            <span className="tb-footer-highlight">5 companies</span> trust
            SolarNest for clean energy solutions
          </span>
          <div className="tb-dot" />
        </div>
      </section>
    </>
  );
}
