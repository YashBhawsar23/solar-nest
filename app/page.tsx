import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import WhyUs from "@/components/sections/WhyUs";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import TrustedBy from "@/components/sections/Trustedby";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <Services />
      <WhyUs />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  );
}
