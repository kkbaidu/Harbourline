import { Hero } from "@/components/site/hero";
import {
  CaseStudy,
  Clients,
  ClosingAction,
  Insight,
  Process,
  Services,
  Testimonial,
} from "@/components/site/home-sections";

export default function Home() {
  return (
    <>
      <Hero />
      <Clients />
      <Services />
      <CaseStudy />
      <Process />
      <Testimonial />
      <Insight />
      <ClosingAction />
    </>
  );
}
