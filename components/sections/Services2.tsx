import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Services – SolarNest",
  description:
    "Explore SolarNest's full range of home solar services — rooftop installation, battery storage, energy monitoring, maintenance, subsidy assistance, and net metering.",
};

// ─── Data ────────────────────────────────────────────────────────────────────

const SERVICES = [
  {
    id: "rooftop-installation",
    icon: "🏡",
    tag: "Most Popular",
    tagColor: "#FBBF24",
    title: "Rooftop Installation",
    shortDesc: "End-to-end installation by MNRE-certified engineers.",
    fullDesc:
      "Our rooftop installation service covers everything — an on-site survey to assess your roof structure and sunlight exposure, a custom system design optimised for your energy needs, procurement of Tier-1 solar panels, physical installation, wiring, inverter setup, and final commissioning with grid synchronisation.",
    highlights: [
      "Free site survey & feasibility check",
      "Custom system design (1 kW – 100 kW)",
      "Tier-1 panel brands (Waaree, Adani, Luminous)",
      "Commissioning within 48 hours of installation",
      "5-year workmanship warranty",
    ],
    stat: { value: "2 days", label: "Avg. install time" },
  },
  {
    id: "battery-storage",
    icon: "🔋",
    tag: "24/7 Power",
    tagColor: "#34D399",
    title: "Battery Storage Systems",
    shortDesc: "Lithium-ion storage for uninterrupted power, day or night.",
    fullDesc:
      "Solar panels produce power during daylight — but your home runs around the clock. Our lithium-ion battery storage systems capture surplus daytime energy and release it at night or during grid outages, ensuring you're never without clean power regardless of conditions.",
    highlights: [
      "LFP (Lithium Iron Phosphate) chemistry — safe & long-lasting",
      "Capacities from 5 kWh to 50 kWh",
      "Seamless solar + grid hybrid integration",
      "Auto-switchover during power cuts (<20ms)",
      "10-year battery warranty",
    ],
    stat: { value: "10 yr", label: "Battery warranty" },
  },
  {
    id: "energy-monitoring",
    icon: "📊",
    tag: "Smart Tech",
    tagColor: "#818CF8",
    title: "Energy Monitoring",
    shortDesc: "Live dashboards so you always know exactly what's happening.",
    fullDesc:
      "Our cloud-connected monitoring platform gives you a real-time window into your solar system's performance. Track generation, consumption, grid export, CO₂ savings, and financial savings — all from a sleek mobile app or web dashboard. Alerts notify you instantly of any anomalies.",
    highlights: [
      "iOS & Android app with live data",
      "Historical reports (daily / monthly / yearly)",
      "CO₂ offset & savings calculator",
      "Instant fault alerts via push notification",
      "Remote diagnostics for faster service",
    ],
    stat: { value: "Live", label: "Real-time data" },
  },
  {
    id: "maintenance-repair",
    icon: "🔧",
    tag: "AMC Plans",
    tagColor: "#F97316",
    title: "Maintenance & Repair",
    shortDesc: "Keep your system at peak output for decades.",
    fullDesc:
      "Solar panels are low-maintenance, but not zero-maintenance. Dust, bird droppings, and seasonal grime can reduce output by up to 25%. Our annual maintenance contracts include scheduled panel cleaning, inverter health checks, wiring inspections, performance testing, and priority repair response.",
    highlights: [
      "Bi-annual panel cleaning included",
      "Inverter & MPPT health diagnostics",
      "Priority 24-hour response SLA",
      "OTA firmware updates for smart inverters",
      "Free labour on covered repairs",
    ],
    stat: { value: "24 hr", label: "Response SLA" },
  },
  {
    id: "subsidy-assistance",
    icon: "📋",
    tag: "Save up to 40%",
    tagColor: "#FBBF24",
    title: "Subsidy Assistance",
    shortDesc: "We navigate all government paperwork so you don't have to.",
    fullDesc:
      "The PM Surya Ghar Muft Bijli Yojana scheme offers up to ₹78,000 in direct subsidies for residential solar installations. Claiming it involves multiple government portals, technical approvals, and documentation. Our team manages the entire process — eligibility check, application, inspection coordination, and subsidy disbursement follow-up.",
    highlights: [
      "₹30,000/kW subsidy for first 2 kW",
      "₹18,000/kW for additional capacity up to 3 kW",
      "Full documentation & portal submission handled",
      "DISCOM approval & inspection coordination",
      "Typical disbursement in 30–60 days",
    ],
    stat: { value: "₹78k", label: "Max subsidy" },
  },
  {
    id: "net-metering",
    icon: "⚡",
    tag: "Earn Back",
    tagColor: "#34D399",
    title: "Net Metering Setup",
    shortDesc: "Turn your roof into a micro power plant — and get paid for it.",
    fullDesc:
      "With net metering, surplus electricity your panels generate gets exported to the grid and credited to your account at a regulated rate. Over a year, this can offset your entire electricity bill. We manage the end-to-end application with your DISCOM — from bi-directional meter installation to final approval.",
    highlights: [
      "Bi-directional smart meter installation",
      "DISCOM application & follow-up managed",
      "Typical approval in 4–8 weeks",
      "Credit against future electricity bills",
      "Annual net metering statement support",
    ],
    stat: { value: "₹0", label: "Effective bill" },
  },
] as const;

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Free Consultation",
    desc: "Call us or fill the form. We discuss your energy needs, roof type, and budget — no commitment required.",
  },
  {
    num: "02",
    title: "Site Survey",
    desc: "Our engineer visits your home, assesses the rooftop, measures shading, and determines the optimal system size.",
  },
  {
    num: "03",
    title: "Custom Proposal",
    desc: "You receive a detailed quote with system specs, expected savings, subsidy eligibility, and ROI timeline.",
  },
  {
    num: "04",
    title: "Installation",
    desc: "Our certified crew installs your system — typically in 1–2 days. We handle all safety checks and clean up completely.",
  },
  {
    num: "05",
    title: "Commissioning & Handover",
    desc: "We test the full system, connect the monitoring app, walk you through the dashboard, and hand over all documents.",
  },
  {
    num: "06",
    title: "Ongoing Support",
    desc: "From subsidy follow-up to annual maintenance, we stay with you for the entire life of your solar system.",
  },
] as const;

// ─── Page ────────────────────────────────────────────────────────────────────

export default function ServicesPage() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=Outfit:wght@300;400;500;600&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .sp-root {
          background: #06090a;
          color: #fff;
          font-family: 'Outfit', sans-serif;
          min-height: 100vh;
        }

        /* ── HERO ── */
        .sp-hero {
          position: relative;
          padding: 10rem 5vw 7rem;
          overflow: hidden;
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }

        .sp-hero-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
          background-size: 64px 64px;
          pointer-events: none;
        }

        .sp-hero-glow {
          position: absolute;
          top: -100px; left: 50%; transform: translateX(-50%);
          width: 800px; height: 500px;
          background: radial-gradient(ellipse, rgba(251,191,36,0.13) 0%, transparent 65%);
          pointer-events: none;
        }

        .sp-hero-inner {
          position: relative;
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 1.5rem;
        }

        .sp-breadcrumb {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.78rem;
          color: rgba(255,255,255,0.3);
          letter-spacing: 0.06em;
        }
        .sp-breadcrumb a {
          color: rgba(255,255,255,0.3);
          text-decoration: none;
          transition: color 0.2s;
        }
        .sp-breadcrumb a:hover { color: #FBBF24; }
        .sp-breadcrumb-sep { color: rgba(255,255,255,0.15); }
        .sp-breadcrumb-current { color: rgba(255,255,255,0.55); }

        .sp-eyebrow {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .sp-eyebrow-line {
          width: 32px; height: 2px;
          background: linear-gradient(90deg, #FBBF24, #34D399);
          border-radius: 2px;
        }
        .sp-eyebrow-text {
          font-size: 0.72rem;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #FBBF24;
        }

        .sp-hero-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2.8rem, 6vw, 5.5rem);
          font-weight: 800;
          line-height: 1.02;
          letter-spacing: -0.035em;
          max-width: 800px;
        }
        .sp-hero-title em {
          font-style: italic;
          background: linear-gradient(135deg, #FBBF24 20%, #34D399 80%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .sp-hero-desc {
          font-size: 1.05rem;
          color: rgba(255,255,255,0.5);
          line-height: 1.8;
          max-width: 560px;
        }

        .sp-hero-cta {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          background: #FBBF24;
          color: #06090a;
          font-family: 'Outfit', sans-serif;
          font-size: 0.95rem;
          font-weight: 600;
          padding: 0.9rem 2rem;
          border-radius: 100px;
          text-decoration: none;
          transition: box-shadow 0.25s, transform 0.2s;
          box-shadow: 0 0 32px rgba(251,191,36,0.35);
          margin-top: 0.5rem;
        }
        .sp-hero-cta:hover {
          transform: translateY(-2px);
          box-shadow: 0 0 48px rgba(251,191,36,0.55);
        }

        .sp-hero-stats {
          display: flex;
          gap: 3rem;
          margin-top: 1rem;
          padding-top: 2.5rem;
          border-top: 1px solid rgba(255,255,255,0.06);
          width: 100%;
          flex-wrap: wrap;
        }
        .sp-stat-val {
          font-family: 'Syne', sans-serif;
          font-size: 2rem;
          font-weight: 800;
          color: #FBBF24;
          line-height: 1;
        }
        .sp-stat-label {
          font-size: 0.75rem;
          color: rgba(255,255,255,0.3);
          margin-top: 0.35rem;
          letter-spacing: 0.07em;
          text-transform: uppercase;
        }

        /* ── SERVICES LIST ── */
        .sp-services {
          padding: 7rem 5vw;
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 1px;
        }

        .sp-service-row {
          display: grid;
          grid-template-columns: 1fr 1.6fr;
          gap: 0;
          background: rgba(255,255,255,0.05);
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.06);
          margin-bottom: 1.5rem;
          transition: border-color 0.3s;
        }

        .sp-service-row:hover {
          border-color: rgba(251,191,36,0.2);
        }

        .sp-service-left {
          padding: 3rem;
          background: #0b1012;
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
          border-right: 1px solid rgba(255,255,255,0.05);
        }

        .sp-service-icon {
          font-size: 2.4rem;
          width: 60px; height: 60px;
          border-radius: 16px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          display: grid;
          place-items: center;
          transition: background 0.3s, border-color 0.3s;
        }

        .sp-service-row:hover .sp-service-icon {
          background: rgba(251,191,36,0.1);
          border-color: rgba(251,191,36,0.25);
        }

        .sp-service-tag {
          display: inline-block;
          font-size: 0.66rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 0.3rem 0.75rem;
          border-radius: 100px;
          width: fit-content;
        }

        .sp-service-title {
          font-family: 'Syne', sans-serif;
          font-size: 1.5rem;
          font-weight: 700;
          color: #fff;
          letter-spacing: -0.02em;
        }

        .sp-service-short {
          font-size: 0.88rem;
          color: rgba(255,255,255,0.4);
          line-height: 1.6;
        }

        .sp-service-stat-box {
          margin-top: auto;
          padding-top: 1.5rem;
          border-top: 1px solid rgba(255,255,255,0.06);
        }
        .sp-service-stat-val {
          font-family: 'Syne', sans-serif;
          font-size: 1.8rem;
          font-weight: 800;
          color: #FBBF24;
          line-height: 1;
        }
        .sp-service-stat-label {
          font-size: 0.72rem;
          color: rgba(255,255,255,0.3);
          margin-top: 0.3rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }

        /* Right side */
        .sp-service-right {
          padding: 3rem;
          background: #0d1416;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .sp-service-full {
          font-size: 0.92rem;
          color: rgba(255,255,255,0.5);
          line-height: 1.85;
        }

        .sp-highlights-title {
          font-family: 'Syne', sans-serif;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.25);
          margin-bottom: 0.75rem;
        }

        .sp-highlights {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .sp-highlight-item {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          font-size: 0.88rem;
          color: rgba(255,255,255,0.6);
          line-height: 1.5;
        }

        .sp-highlight-dot {
          width: 5px; height: 5px;
          border-radius: 50%;
          background: #34D399;
          flex-shrink: 0;
          margin-top: 0.45rem;
        }

        .sp-service-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: #FBBF24;
          text-decoration: none;
          font-size: 0.88rem;
          font-weight: 600;
          margin-top: auto;
          padding-top: 1rem;
          border-top: 1px solid rgba(255,255,255,0.05);
          transition: gap 0.2s;
          width: fit-content;
        }
        .sp-service-link:hover { gap: 0.85rem; }

        @media (max-width: 768px) {
          .sp-service-row { grid-template-columns: 1fr; }
          .sp-service-left { border-right: none; border-bottom: 1px solid rgba(255,255,255,0.05); }
        }

        /* ── PROCESS ── */
        .sp-process {
          padding: 6rem 5vw;
          background: #080c0d;
          border-top: 1px solid rgba(255,255,255,0.05);
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .sp-process-inner {
          max-width: 1200px;
          margin: 0 auto;
        }
        .sp-section-eyebrow {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.2rem;
        }
        .sp-section-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2rem, 3.5vw, 3rem);
          font-weight: 800;
          letter-spacing: -0.03em;
          margin-bottom: 4rem;
          max-width: 560px;
        }
        .sp-section-title em {
          font-style: italic;
          background: linear-gradient(135deg, #FBBF24 20%, #34D399 80%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .sp-steps {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          background: rgba(255,255,255,0.05);
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.06);
        }

        @media (max-width: 900px) {
          .sp-steps { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 560px) {
          .sp-steps { grid-template-columns: 1fr; }
        }

        .sp-step {
          padding: 2.5rem 2rem;
          background: #0b1012;
          position: relative;
          transition: background 0.25s;
        }
        .sp-step:hover { background: #0f1719; }

        .sp-step-num {
          font-family: 'Syne', sans-serif;
          font-size: 3rem;
          font-weight: 800;
          color: rgba(255,255,255,0.05);
          line-height: 1;
          margin-bottom: 1.2rem;
          letter-spacing: -0.04em;
          transition: color 0.25s;
        }
        .sp-step:hover .sp-step-num {
          color: rgba(251,191,36,0.12);
        }

        .sp-step-title {
          font-family: 'Syne', sans-serif;
          font-size: 1.05rem;
          font-weight: 700;
          color: #fff;
          margin-bottom: 0.6rem;
        }

        .sp-step-desc {
          font-size: 0.85rem;
          color: rgba(255,255,255,0.4);
          line-height: 1.75;
        }

        /* ── CTA BANNER ── */
        .sp-cta {
          padding: 7rem 5vw;
          position: relative;
          overflow: hidden;
        }
        .sp-cta-glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at 50% 50%, rgba(251,191,36,0.1) 0%, transparent 60%);
          pointer-events: none;
        }
        .sp-cta-inner {
          max-width: 760px;
          margin: 0 auto;
          text-align: center;
          position: relative;
        }
        .sp-cta-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2rem, 4vw, 3.5rem);
          font-weight: 800;
          letter-spacing: -0.03em;
          line-height: 1.08;
          margin-bottom: 1.2rem;
        }
        .sp-cta-desc {
          font-size: 1rem;
          color: rgba(255,255,255,0.45);
          line-height: 1.75;
          max-width: 480px;
          margin: 0 auto 2.5rem;
        }
        .sp-cta-btns {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        .sp-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: #FBBF24;
          color: #06090a;
          font-weight: 600;
          font-size: 0.95rem;
          padding: 0.95rem 2.2rem;
          border-radius: 100px;
          text-decoration: none;
          transition: box-shadow 0.25s, transform 0.2s;
          box-shadow: 0 0 32px rgba(251,191,36,0.3);
        }
        .sp-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 0 48px rgba(251,191,36,0.5);
        }
        .sp-btn-ghost {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          border: 1px solid rgba(255,255,255,0.15);
          color: rgba(255,255,255,0.7);
          font-size: 0.95rem;
          font-weight: 500;
          padding: 0.95rem 2.2rem;
          border-radius: 100px;
          text-decoration: none;
          transition: border-color 0.2s, color 0.2s;
        }
        .sp-btn-ghost:hover {
          border-color: rgba(251,191,36,0.4);
          color: #FBBF24;
        }
      `}</style>

      <div className="sp-root">
        {/* ── HERO ── */}
        <section className="sp-hero">
          <div className="sp-hero-grid" />
          <div className="sp-hero-glow" />
          <div className="sp-hero-inner">
            <nav className="sp-breadcrumb">
              <Link href="/">Home</Link>
              <span className="sp-breadcrumb-sep">›</span>
              <span className="sp-breadcrumb-current">Services</span>
            </nav>

            <div className="sp-eyebrow">
              <div className="sp-eyebrow-line" />
              <span className="sp-eyebrow-text">What We Offer</span>
            </div>

            <h1 className="sp-hero-title">
              Every service your
              <br />
              home solar needs,
              <br />
              <em>under one roof.</em>
            </h1>

            <p className="sp-hero-desc">
              From initial consultation to decades of after-sales support —
              SolarNest is your end-to-end partner for clean, reliable, and
              profitable home energy.
            </p>

            <Link href="#contact" className="sp-hero-cta">
              Get a free assessment →
            </Link>

            <div className="sp-hero-stats">
              {[
                { value: "5,000+", label: "Installations done" },
                { value: "6", label: "Service categories" },
                { value: "25 yr", label: "Panel warranty" },
                { value: "98%", label: "Satisfaction rate" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="sp-stat-val">{s.value}</div>
                  <div className="sp-stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SERVICES LIST ── */}
        <section style={{ padding: "6rem 5vw" }}>
          <div
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              gap: "1.5rem",
            }}
          >
            {SERVICES.map((service) => (
              <div className="sp-service-row" key={service.id} id={service.id}>
                {/* Left panel */}
                <div className="sp-service-left">
                  <div className="sp-service-icon">{service.icon}</div>
                  <span
                    className="sp-service-tag"
                    style={{
                      color: service.tagColor,
                      background: `${service.tagColor}18`,
                      border: `1px solid ${service.tagColor}35`,
                    }}
                  >
                    {service.tag}
                  </span>
                  <h2 className="sp-service-title">{service.title}</h2>
                  <p className="sp-service-short">{service.shortDesc}</p>
                  <div className="sp-service-stat-box">
                    <div className="sp-service-stat-val">
                      {service.stat.value}
                    </div>
                    <div className="sp-service-stat-label">
                      {service.stat.label}
                    </div>
                  </div>
                </div>

                {/* Right panel */}
                <div className="sp-service-right">
                  <p className="sp-service-full">{service.fullDesc}</p>
                  <div>
                    <p className="sp-highlights-title">What&apos;s included</p>
                    <ul className="sp-highlights">
                      {service.highlights.map((h) => (
                        <li className="sp-highlight-item" key={h}>
                          <div className="sp-highlight-dot" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link href="#contact" className="sp-service-link">
                    Enquire about this service →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── PROCESS ── */}
        <section className="sp-process">
          <div className="sp-process-inner">
            <div className="sp-section-eyebrow">
              <div className="sp-eyebrow-line" />
              <span className="sp-eyebrow-text">How It Works</span>
            </div>
            <h2 className="sp-section-title">
              From enquiry to
              <br />
              <em>clean energy</em> in 6 steps
            </h2>

            <div className="sp-steps">
              {PROCESS_STEPS.map((step) => (
                <div className="sp-step" key={step.num}>
                  <div className="sp-step-num">{step.num}</div>
                  <h3 className="sp-step-title">{step.title}</h3>
                  <p className="sp-step-desc">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="sp-cta" id="contact">
          <div className="sp-cta-glow" />
          <div className="sp-cta-inner">
            <h2 className="sp-cta-title">
              Ready to start saving on every electricity bill?
            </h2>
            <p className="sp-cta-desc">
              Book a free, no-obligation site assessment. Our expert will visit
              your home and give you a tailored quote within 24 hours.
            </p>
            <div className="sp-cta-btns">
              <Link href="tel:+919876543210" className="sp-btn-primary">
                📞 Call us now
              </Link>
              <Link href="mailto:hello@solarnest.in" className="sp-btn-ghost">
                ✉️ Email us
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
