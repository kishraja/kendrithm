import type { Metadata } from 'next';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { services } from './services-data';

export const metadata: Metadata = {
  title: 'Our Services - Kendrithm',
  description: 'Explore the full range of digital marketing and web development services offered by Kendrithm, including SEO, SEM, SMM, and more.',
};

export default function ServicesPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
      <section className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">Our Services</h1>
        <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed mt-4">
          A complete suite of digital solutions to accelerate your growth.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service) => (
          <Link href={`/services/${service.slug}`} key={service.title} className="block h-full">
            <Card className="glass-card h-full flex flex-col group hover:border-primary transition-all duration-300 transform hover:-translate-y-2">
              <CardHeader>
                {service.icon}
                <CardTitle className="mt-4">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{service.shortDescription}</p>
              </CardContent>
              <div className="p-6 pt-0 mt-auto">
                <span className="font-semibold text-primary flex items-center gap-2">
                  View Details <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Card>
          </Link>
        ))}
      </section>
    </div>
  );
}
