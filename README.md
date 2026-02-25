# SolarNest – Solar Panel Company Website

A modern, production-ready website for a solar panel installation company, built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
solarnest/
├── app/
│   ├── globals.css          # Global styles & Tailwind
│   ├── layout.tsx           # Root layout (metadata, nav, footer)
│   └── page.tsx             # Home page (composes all sections)
│
├── components/
│   ├── ui/
│   │   ├── Button.tsx       # Reusable button (primary/outline/dark)
│   │   ├── SectionLabel.tsx # Uppercase section label
│   │   └── RevealOnScroll.tsx # Intersection Observer animation wrapper
│   │
│   └── sections/
│       ├── Navbar.tsx       # Fixed nav with mobile menu
│       ├── Hero.tsx         # Landing hero with stats
│       ├── Services.tsx     # 6-card services grid
│       ├── WhyUs.tsx        # Features + savings chart
│       ├── Testimonials.tsx # 3 customer reviews
│       ├── FAQ.tsx          # Accordion FAQ (client component)
│       ├── Contact.tsx      # Contact form with validation (client)
│       └── Footer.tsx       # Footer with links
│
├── lib/
│   └── data.ts              # All site content (easy to edit)
│
├── tailwind.config.ts       # Custom colors & fonts
├── tsconfig.json
├── next.config.ts
└── package.json
```

---

## ✏️ Customization

### Change company name, contact info & content
Edit **`lib/data.ts`** — all services, testimonials, FAQs, and stats are defined there.

Update the contact info in **`components/sections/Contact.tsx`**:
```ts
const CONTACT_DETAILS = [
  { icon: "📞", label: "Call Us", value: "+91 XXXXX XXXXX" },
  { icon: "✉️", label: "Email Us", value: "hello@yourcompany.com" },
  ...
]
```

### Change colors
Edit **`tailwind.config.ts`**:
```ts
colors: {
  sun: { DEFAULT: "#F5A623" },      // amber/gold
  forest: { DEFAULT: "#0E1A0F" },  // dark green
  ...
}
```

### Add a new page (e.g. /about)
```bash
# Create app/about/page.tsx
```

---

## 🌐 Deployment

### Deploy to Vercel (recommended)
```bash
npm install -g vercel
vercel
```

### Build for production
```bash
npm run build
npm start
```

---

## 📦 Tech Stack

| Tech | Purpose |
|------|---------|
| Next.js 14 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Lucide React | Icons |
| Intersection Observer API | Scroll animations |

---

## 🔌 Connect a Backend (Optional)

To make the contact form send real emails, update `handleSubmit` in `Contact.tsx`:

```ts
const handleSubmit = async (e: FormEvent) => {
  e.preventDefault();
  await fetch("/api/contact", {
    method: "POST",
    body: JSON.stringify(form),
  });
};
```

Then create `app/api/contact/route.ts` and use **Nodemailer**, **Resend**, or **SendGrid**.
