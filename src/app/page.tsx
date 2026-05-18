import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Assistance } from "@/components/sections/assistance";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Philosophy } from "@/components/sections/philosophy";
import { PracticeAreas } from "@/components/sections/practice-areas";
import { Reviews } from "@/components/sections/reviews";

export default function Home() {
  return (
  <>
    <Header />
    <main>
      <Hero />
      <Philosophy />
      <Experience />
      <Assistance />
      <Reviews />
      <PracticeAreas />
      <Contact />
    </main>
    <Footer />
  </>
  );
}
