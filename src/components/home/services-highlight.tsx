import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Code, Search, BarChart, Megaphone, Users } from 'lucide-react';

const services = [
  {
    icon: <Code className="w-8 h-8 text-primary" />,
    title: "Web Development",
    description: "Custom, responsive, and performance-driven websites.",
    href: "/services/web-development",
  },
  {
    icon: <Search className="w-8 h-8 text-primary" />,
    title: "SEO Services",
    description: "Rank higher on search engines with our proven SEO strategies.",
    href: "/services/seo",
  },
  {
    icon: <BarChart className="w-8 h-8 text-primary" />,
    title: "Performance Marketing",
    description: "Maximizing your ROI with data-driven advertising campaigns.",
    href: "/services/performance-marketing",
  },
  {
    icon: <Users className="w-8 h-8 text-primary" />,
    title: "Social Media",
    description: "Engage your audience and build a powerful brand on social media.",
    href: "/services/smm",
  },
];

export function ServicesHighlight() {
  return (
    <section className="py-12 md:py-24 bg-background/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Our Core Services</h2>
          <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed">
            We offer a comprehensive suite of digital services to elevate your brand.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <Link href={service.href} key={service.title} className="block h-full">
              <Card className="glass-card h-full flex flex-col group hover:border-primary transition-all duration-300 transform hover:-translate-y-2">
                <CardHeader>
                  {service.icon}
                  <CardTitle className="mt-4">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
                <div className="p-6 pt-0 mt-auto">
                  <span className="font-semibold text-primary flex items-center gap-2">
                    Learn More <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
