export const SERVICES = [
  {
    icon: "🏡",
    title: "Rooftop Installation",
    description:
      "Complete end-to-end solar panel installation — site survey, system design, installation, and commissioning by MNRE-certified engineers.",
  },
  {
    icon: "🔋",
    title: "Battery Storage",
    description:
      "Lithium-ion battery systems store excess solar energy for use at night or during grid outages, ensuring 24/7 power reliability.",
  },
  {
    icon: "📊",
    title: "Energy Monitoring",
    description:
      "Real-time monitoring via our mobile app. Track energy production, consumption, savings, and CO₂ offset from anywhere.",
  },
  {
    icon: "🔧",
    title: "Maintenance & Repair",
    description:
      "Annual maintenance contracts, panel cleaning, inverter servicing, and 24/7 support to keep your system at peak performance.",
  },
  {
    icon: "📋",
    title: "Subsidy Assistance",
    description:
      "We help you avail PM Surya Ghar scheme subsidies — up to ₹78,000 reduction on your system cost. We handle all paperwork.",
  },
  {
    icon: "⚡",
    title: "Net Metering Setup",
    description:
      "Sell surplus power back to the grid. We manage the complete net metering application and DISCOM coordination for you.",
  },
] as const;

export const FEATURES = [
  {
    icon: "🏆",
    title: "MNRE Certified Engineers",
    description:
      "Every installation is handled by government-certified solar professionals with years of proven field experience.",
  },
  {
    icon: "💳",
    title: "Easy EMI & Zero Down Payment",
    description:
      "Flexible financing so you start saving from day one — no large upfront investment required.",
  },
  {
    icon: "🛡️",
    title: "30-Year Panel Warranty",
    description:
      "Tier-1 panels with 30-year performance guarantee. 80% output guaranteed even after 30 years of operation.",
  },
  {
    icon: "📞",
    title: "7-Day After-Sales Support",
    description:
      "Dedicated support team available every day. AMC plans keep your system running optimally for decades.",
  },
] as const;

export const SAVINGS_BARS = [
  { label: "1 kW", value: 30 },
  { label: "3 kW", value: 65 },
  { label: "5 kW", value: 85 },
  { label: "10 kW", value: 100 },
] as const;

export const TESTIMONIALS = [
  {
    initials: "RS",
    name: "Rajesh Sharma",
    location: "Bhopal, MP",
    text: "SolarNest installed a 5kW system in just 2 days. Our monthly electricity bill dropped from ₹6,800 to under ₹600. The team handled all the subsidy paperwork too!",
    rating: 5,
  },
  {
    initials: "PV",
    name: "Priya Verma",
    location: "Indore, MP",
    text: "Excellent service from start to finish. The monitoring app is fantastic — I can see exactly how much power we're generating and saving every single day.",
    rating: 5,
  },
  {
    initials: "AK",
    name: "Anil Kumar",
    location: "Jabalpur, MP",
    text: "We went solar 3 years ago with SolarNest and haven't looked back. The system has paid for itself already and our electricity bill is essentially zero.",
    rating: 5,
  },
] as const;

export const FAQS = [
  {
    question: "How much does a solar installation cost?",
    answer:
      "A typical 3kW residential system costs ₹1.8–2.5 lakhs before subsidy. With the PM Surya Ghar scheme, you can receive up to ₹78,000 in government subsidy. We also offer EMI options starting at ₹2,500/month.",
  },
  {
    question: "How long does installation take?",
    answer:
      "Installation typically takes 1–3 days depending on system size. Net metering connection takes an additional 2–4 weeks, which we manage on your behalf.",
  },
  {
    question: "What happens on cloudy or rainy days?",
    answer:
      "Solar panels generate power from daylight, not just direct sunlight, producing 10–25% output on cloudy days. Battery storage ensures power reserves for low-sunlight periods.",
  },
  {
    question: "Am I eligible for the PM Surya Ghar subsidy?",
    answer:
      "Most residential properties are eligible. The subsidy is ₹30,000/kW for the first 2kW and ₹18,000/kW up to 3kW. Our team verifies eligibility and handles the complete application at no charge.",
  },
  {
    question: "What warranty do you offer?",
    answer:
      "30-year performance warranty on panels, 10-year product warranty on inverters, and 5-year workmanship warranty on installation. Annual Maintenance Contracts (AMC) are also available.",
  },
] as const;

export const STATS = [
  { value: "5,000+", label: "Homes Powered" },
  { value: "₹0", label: "Down Payment Options" },
  { value: "30 Yr", label: "Panel Warranty" },
  { value: "98%", label: "Customer Satisfaction" },
] as const;
