import { IconSprite } from './components/Icon';
import Header from './components/Header';
import Footer from './components/Footer';
import ToTop from './components/ToTop';
import { ContactDialogProvider } from './context/ContactDialogContext';
import { usePointerEffects } from './hooks/usePointerEffects';
import { useRevealOnScroll } from './hooks/useRevealOnScroll';
import Hero from './sections/Hero';
import SegmentsStrip from './sections/SegmentsStrip';
import Challenges from './sections/Challenges';
import Process from './sections/Process';
import Differentials from './sections/Differentials';
import Results from './sections/Results';
import Signals from './sections/Signals';
import Cases from './sections/Cases';
import Technologies from './sections/Technologies';
import Faq from './sections/Faq';
import Cta from './sections/Cta';

export default function App() {
  useRevealOnScroll();
  usePointerEffects();

  return (
    <ContactDialogProvider>
      <IconSprite />
      <Header />
      <main>
        <Hero />
        <SegmentsStrip />
        <Challenges />
        <Process />
        <Differentials />
        <Results />
        <Signals />
        <Cases />
        <Technologies />
        <Faq />
      </main>
      <Cta />
      <Footer />
      <ToTop />
    </ContactDialogProvider>
  );
}
