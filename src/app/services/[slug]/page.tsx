import { services } from '../services-data';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

type Props = {
    params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const service = services.find((s) => s.slug === params.slug);

    if (!service) {
        return {
            title: 'Service Not Found',
        };
    }

    return {
        title: `${service.title} - Kendrithm`,
        description: service.shortDescription,
    };
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
    const service = services.find((s) => s.slug === params.slug);

    if (!service) {
        notFound();
    }

    return (
        <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
            <section className="text-center mb-12">
                <div className="inline-block p-4 bg-primary/10 rounded-lg mb-4">
                    {service.icon}
                </div>
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">{service.title}</h1>
                <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed mt-4">
                    {service.longDescription}
                </p>
            </section>

            <section className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-8">What's Included?</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {service.features.map((feature) => (
                        <div key={feature.title} className="flex gap-4">
                            <div>
                                <CheckCircle className="w-8 h-8 text-primary mt-1" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold">{feature.title}</h3>
                                <p className="text-muted-foreground">{feature.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
            
            <section className="text-center mt-20">
                <div className="glass-card max-w-3xl mx-auto p-8">
                    <h2 className="text-3xl font-bold">Ready to Elevate Your Business?</h2>
                    <p className="text-muted-foreground mt-2">Contact us today for a free consultation and let's discuss how our {service.title} can help you achieve your goals.</p>
                    <Button asChild size="lg" className="mt-6 bg-accent hover:bg-accent/90 text-accent-foreground font-bold shadow-lg shadow-accent/20 transition-all duration-300 hover:scale-105">
                      <Link href="/contact">Get Free Consultation</Link>
                    </Button>
                </div>
            </section>
        </div>
    );
}

export async function generateStaticParams() {
    return services.map((service) => ({
        slug: service.slug,
    }));
}
