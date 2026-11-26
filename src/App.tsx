import { Navbar } from './features/navigation/Navbar';
import { Hero } from './features/hero/Hero';
import { ValueProposition } from './features/value-proposition/ValueProposition';
import { Demos } from './features/demos/Demos';
import { Process } from './features/process/Process';
import { Team } from './features/team/Team';
import { Contact } from './features/contact/Contact';
import { Footer } from './features/footer/Footer';

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-surface focus:text-ink focus:border focus:border-border focus:rounded-lg"
      >
        Saltar al contenido principal
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <ValueProposition />
        <Demos />
        <Process />
        <Team />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
