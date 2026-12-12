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
