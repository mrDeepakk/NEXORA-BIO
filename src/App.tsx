import { Navbar } from "./components/navigation/Navbar";
import { Footer } from "./components/layout/Footer";
import { PageWrapper } from "./components/layout/PageWrapper";
import { Hero } from "./sections/Hero/Hero";
import { Innovation } from "./sections/Innovation/Innovation";
import { InnovationStatement } from "./sections/Innovation/InnovationStatement";
import { Technology } from "./sections/Technology/Technology";
import { Research } from "./sections/Research/Research";
import { Capabilities } from "./sections/Capabilities/Capabilities";
import { Impact } from "./sections/Impact/Impact";
import { FinalCTA } from "./sections/FinalCTA/FinalCTA";

export default function App() {
  return (
    <>
      <Navbar />
      <PageWrapper>
        <Hero />
        <Innovation />
        <InnovationStatement />
        <Technology />
        <Research />
        <Capabilities />
        <Impact />
        <FinalCTA />
      </PageWrapper>
      <Footer />
    </>
  );
}