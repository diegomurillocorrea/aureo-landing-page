import { Closing } from "@/components/closing";
import { Fees } from "@/components/fees";
import { Footer } from "@/components/footer";
import { Games } from "@/components/games";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { PayWithUs } from "@/components/pay-with-us";
import { Questions } from "@/components/questions";
import { RefreshOnReturn } from "@/components/refresh-on-return";
import { ScrollReveal } from "@/components/scroll-reveal";
import { Services } from "@/components/services";
import { StructuredData } from "@/components/structured-data";
import { Steps } from "@/components/steps";

export default function Home() {
  return (
    <div id="inicio" className="overflow-x-clip">
      <StructuredData />
      <Navbar />
      <Hero />
      <main>
        <PayWithUs />
        <Services />
        <Games />
        <Steps />
        <Fees />
        <Questions />
        <Closing />
      </main>
      <Footer />
      <ScrollReveal />
      <RefreshOnReturn />
    </div>
  );
}
