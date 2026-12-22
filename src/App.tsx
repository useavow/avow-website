import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Close, Compare, Faq, Features, Partner, Security, Status, Tools, Trio } from './components/Sections';
import { Story } from './components/Story';

export default function App() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Story />
        <Trio />
        <Features />
        <Security />
        <Status />
        <Tools />
        <Compare />
        <Partner />
        <Faq />
        <Close />
      </main>
      <Footer />
    </>
  );
}
