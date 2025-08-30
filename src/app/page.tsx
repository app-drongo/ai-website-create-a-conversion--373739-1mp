import Herosapintegrationservices from '@/components/Herosapintegrationservices';
import Features from '@/components/Features';
import Cta from '@/components/Cta';

export default function SapIntegrationServicesPage() {
  return (
    <main className="min-h-screen">
      <section id="section-0" className="scroll-mt-16">
        <Herosapintegrationservices />
      </section>
      <section id="section-1" className="scroll-mt-16">
        <Features />
      </section>
      <section id="section-2" className="scroll-mt-16">
        <Cta />
      </section>
    </main>
  );
}