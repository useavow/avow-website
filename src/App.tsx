import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Faq } from './components/Faq';
import { Close, Compare, Features, Partner, Security, Tools, Trio } from './components/Sections';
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
        <Tools />
        <Compare />
        <Partner />
        <Faq />
        <Close />
      </main>
      <Footer />
      <Analytics />
      <SpeedInsights />
    </>
  );
}
