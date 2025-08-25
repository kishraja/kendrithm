import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function CtaStrip() {
  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="glass-card p-8 md:p-12 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Ready to Grow?</h2>
            <p className="text-muted-foreground mt-2">Let's build something amazing together. Get in touch for a free consultation.</p>
          </div>
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold shadow-lg shadow-accent/20 transition-all duration-300 hover:scale-105 shrink-0">
            <Link href="/contact">Get Free Consultation</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
