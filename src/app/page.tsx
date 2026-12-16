import { KitProvider } from '@/context/KitContext';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Manifesto from '@/components/Manifesto';
import Collection from '@/components/Collection';
import Marquee from '@/components/Marquee';
import Features from '@/components/Features';
import FieldNotes from '@/components/FieldNotes';
import Specs from '@/components/Specs';
import Join from '@/components/Join';
import KitDrawer from '@/components/KitDrawer';
import Toast from '@/components/Toast';

export default function Page() {
  return (
    <KitProvider>
      <Nav />
      <main>
        <Hero />
        <Manifesto />
        <Collection />
        <Marquee />
        <Features />
        <FieldNotes />
        <Specs />
        <Join />
      </main>
      <KitDrawer />
      <Toast />
    </KitProvider>
  );
}
