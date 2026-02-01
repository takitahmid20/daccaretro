import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import Manifesto from '@/components/sections/Manifesto';

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Manifesto />
      <Footer />
    </main>
  );
}

