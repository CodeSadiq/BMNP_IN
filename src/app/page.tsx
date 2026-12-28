import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import {
  AboutSection,
  HowItWorksSection,
  InternshipSection,
  ProblemSection,
  ProductSection,
  RecognitionSection,
  TeamSection,
} from "@/components/Sections";
import { TankSimulator } from "@/components/TankSimulator";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <TankSimulator />
        <ProblemSection />
        <HowItWorksSection />
        <ProductSection />
        <AboutSection />
        <RecognitionSection />
        <TeamSection />
        <InternshipSection />
      </main>
      <Footer />
    </>
  );
}
