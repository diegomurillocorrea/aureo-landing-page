import { Closing } from "@/components/closing";
import { Fees } from "@/components/fees";
import { Footer } from "@/components/footer";
import { Games } from "@/components/games";
import { Hero } from "@/components/hero";
import { PayWithUs } from "@/components/pay-with-us";
import { Questions } from "@/components/questions";
import { Services } from "@/components/services";
import { Steps } from "@/components/steps";

export default function Home() {
  return (
    <div id="inicio" className="overflow-x-clip">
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
    </div>
  );
}
