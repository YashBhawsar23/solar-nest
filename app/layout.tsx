import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "SolarNest – Home Solar Panel Installation",
  description:
    "Expert solar panel installation for homes across India. Cut electricity bills, go green, and achieve energy independence. Free site assessment available.",
  keywords: ["solar panels", "solar installation", "home solar", "rooftop solar", "solar energy India"],
  openGraph: {
    title: "SolarNest – Home Solar Panel Installation",
    description: "Power your home with clean sunlight. Expert solar installation, 25-year warranty, subsidy assistance.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
