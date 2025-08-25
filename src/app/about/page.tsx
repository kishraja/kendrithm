import type { Metadata } from 'next';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Zap, Users, Target } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us - Kendrithm',
  description: 'Learn about Kendrithm, our mission, vision, values, and the team driving digital marketing and web development success.',
};

const teamMembers = [
  { name: 'Alex Johnson', role: 'CEO & Founder', image: 'https://placehold.co/400x400.png', aiHint: 'person portrait' },
  { name: 'Maria Garcia', role: 'Head of Marketing', image: 'https://placehold.co/400x400.png', aiHint: 'woman professional' },
  { name: 'David Chen', role: 'Lead Developer', image: 'https://placehold.co/400x400.png', aiHint: 'man professional' },
  { name: 'Emily White', role: 'SEO Specialist', image: 'https://placehold.co/400x400.png', aiHint: 'woman smiling' },
];

const values = [
    { icon: <Zap className="w-6 h-6 text-primary" />, title: 'Innovation', description: 'We constantly adapt to the latest digital trends to keep you ahead.'},
    { icon: <CheckCircle className="w-6 h-6 text-primary" />, title: 'Results-Driven', description: 'Our strategies are focused on delivering measurable success and ROI.'},
    { icon: <Users className="w-6 h-6 text-primary" />, title: 'Partnership', description: 'We work as an extension of your team, dedicated to your growth.'},
    { icon: <Target className="w-6 h-6 text-primary" />, title: 'Transparency', description: 'Honest communication and clear reporting are at our core.'},
]

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-24 space-y-20">
      <section className="text-center">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">About Kendrithm</h1>
        <p className="max-w-[800px] mx-auto text-muted-foreground md:text-xl/relaxed mt-4">
          We are a passionate team of digital experts dedicated to helping businesses build, rank, and thrive in the online world.
        </p>
      </section>

      <section className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold">Our Mission & Story</h2>
          <p className="text-muted-foreground">
            Kendrithm was founded with a simple yet powerful goal: to provide transparent, effective, and innovative digital marketing and web development solutions. We saw a gap in the market for an agency that truly partners with its clients, understanding their unique challenges and celebrating their successes as our own. From our humble beginnings, we've grown into a full-service agency that has helped hundreds of businesses achieve remarkable growth.
          </p>
          <p className="text-muted-foreground">
            Our vision is to be the most trusted digital growth partner for businesses of all sizes, empowering them to reach their full potential through strategic, data-driven online strategies.
          </p>
        </div>
        <div>
          <Image src="https://placehold.co/600x400.png" data-ai-hint="team collaboration" alt="Our Team" width={600} height={400} className="rounded-lg shadow-lg" />
        </div>
      </section>

      <section>
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Why Choose Us?</h2>
            <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed mt-2">
                Our values guide everything we do.
            </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
                <div key={value.title} className="text-center p-6 glass-card">
                    {value.icon}
                    <h3 className="text-xl font-bold mt-4">{value.title}</h3>
                    <p className="text-muted-foreground mt-2">{value.description}</p>
                </div>
            ))}
        </div>
      </section>

      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Meet Our Team</h2>
          <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed mt-2">
            The passionate minds behind your digital success.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member) => (
            <div key={member.name} className="relative group overflow-hidden rounded-lg">
              <Image src={member.image} data-ai-hint={member.aiHint} alt={member.name} width={400} height={400} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-4">
                <h3 className="text-xl font-bold text-white">{member.name}</h3>
                <p className="text-primary">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
