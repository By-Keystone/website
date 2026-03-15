import {
  About,
  Contact,
  Hero,
  Process,
  Services,
  Stats,
} from "@/components/Pages/Home";

export default function Page() {
  return (
    <main>
      <Hero />
      <Stats />
      <About />
      <Services />
      <Process />
      <Contact />
    </main>
  );
}
