import { Hero } from '@/components/home/hero';
import { Stats } from '@/components/home/stats';
import { ServicesHighlight } from '@/components/home/services-highlight';
import { Testimonials } from '@/components/home/testimonials';
import { CtaStrip } from '@/components/home/cta-strip';
import AiIntroduction from '@/components/home/ai-introduction';
import { Clients } from '@/components/home/clients';

export default function Home() {
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Hero />
      <Clients />
      <div className="container mx-auto px-4 md:px-6">
        <AiIntroduction />
      </div>
      <Stats />
      <ServicesHighlight />
      <Testimonials />
      <CtaStrip />
    </div>
  );
}
