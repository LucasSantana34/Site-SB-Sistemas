import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import Hero from '../sections/Hero';
import SegmentsStrip from '../sections/SegmentsStrip';
import Challenges from '../sections/Challenges';
import Process from '../sections/Process';
import Differentials from '../sections/Differentials';
import Results from '../sections/Results';
import Signals from '../sections/Signals';
import Cases from '../sections/Cases';
import Technologies from '../sections/Technologies';
import Faq from '../sections/Faq';
import Cta from '../sections/Cta';

/** Página inicial: todas as seções do site institucional. */
export default function Home() {
  useRevealOnScroll();

  return (
    <>
      <main id="conteudo" tabIndex={-1}>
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
        <Cta />
      </main>
    </>
  );
}
