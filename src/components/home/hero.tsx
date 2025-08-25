import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Script from 'next/script';

export function Hero() {
  return (
    <>
      <Script type="module" src="https://unpkg.com/@splinetool/viewer@1.0.94/build/spline-viewer.js" />
      <section className="relative w-full h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-grid-primary/10 [mask-image:linear-gradient(to_bottom,white_20%,transparent_100%)]"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent rounded-full blur-3xl opacity-20 animate-pulse animation-delay-4000"></div>

        <div className="container mx-auto px-4 md:px-6 z-10 grid md:grid-cols-2 gap-8 items-center">
          <div className="flex flex-col gap-6 text-center md:text-left">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none bg-gradient-to-br from-gray-50 to-gray-400 bg-clip-text text-transparent">
              Kendrithm — Build. Rank. Thrive.
            </h1>
            <p className="max-w-[600px] text-gray-300 md:text-xl mx-auto md:mx-0">
              Web Development & Digital Marketing Services That Drive Real Growth. We combine cutting-edge tech with strategic marketing to deliver outstanding results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button asChild size="lg" className="btn-gradient-primary font-bold shadow-lg shadow-primary/20 transition-all duration-300 hover:scale-105">
                <Link href="/contact">
                  Get Free Consultation <ArrowRight className="ml-2" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-accent text-accent font-bold bg-transparent hover:bg-accent/10 transition-all duration-300 hover:scale-105">
                <Link href="/services">Explore Services</Link>
              </Button>
            </div>
          </div>
          <div className="relative w-full h-64 md:h-full">
            <spline-viewer
              loading-anim-type="spinner-big-dark"
              url="https://prod.spline.design/q-gT2vnt312wzFEk/scene.splinecode"
            ></spline-viewer>
          </div>
        </div>
      </section>
    </>
  );
}
