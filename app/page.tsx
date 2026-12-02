import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { PaymentProvider } from "@/components/PaymentProvider";
import { ProofStrip } from "@/components/ProofStrip";
import { Security } from "@/components/Security";
import { TaxDay } from "@/components/TaxDay";

export default function Home() {
  return (
    <PaymentProvider>
      <Header />
      <main>
        <Hero />
        <ProofStrip />
        <HowItWorks />
        <TaxDay />
        <Security />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </PaymentProvider>
  );
}
