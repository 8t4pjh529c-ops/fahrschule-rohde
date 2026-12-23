import { Two26Hero } from "@/components/Two26Hero";
import { Two26About } from "@/components/Two26About";
import { Two26GraphicMarquee } from "@/components/Two26GraphicMarquee";
import { Two26ClassesGrid } from "@/components/Two26ClassesGrid";
import { Two26WindingRoad } from "@/components/Two26WindingRoad";
import { CostCalculatorSection } from "@/components/CostCalculatorSection";
import { TheoryScheduleSection } from "@/components/TheoryScheduleSection";
import { MiniTheoryQuizSection } from "@/components/MiniTheoryQuizSection";
import { Two26TestimonialDeck } from "@/components/Two26TestimonialDeck";
import { Two26ChatFaq } from "@/components/Two26ChatFaq";

export default function HomePage() {
  return (
    <>
      <Two26Hero />
      <Two26About />
      <Two26GraphicMarquee />
      <Two26ClassesGrid />
      <Two26WindingRoad />
      <CostCalculatorSection />
      <TheoryScheduleSection />
      <MiniTheoryQuizSection />
      <Two26TestimonialDeck />
      <Two26ChatFaq />
    </>
  );
}
