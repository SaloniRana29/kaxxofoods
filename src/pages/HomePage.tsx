import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Products } from '../components/Products';
import { WhyKaxxo } from '../components/WhyKaxxo';
import { Reviews } from '../components/Reviews';
import { FAQ } from '../components/FAQ';
import { Contact } from '../components/Contact';
import { Newsletter } from '../components/Newsletter';

export function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Products />
      <WhyKaxxo />
      <Reviews />
      <FAQ />
      <Newsletter />
      <Contact />
    </>
  );
}
