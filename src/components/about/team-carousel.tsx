"use client";

import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const teamMembers = [
  { name: 'Alex Johnson', role: 'CEO & Founder', image: 'https://placehold.co/400x400.png', aiHint: 'person portrait' },
  { name: 'Maria Garcia', role: 'Head of Marketing', image: 'https://placehold.co/400x400.png', aiHint: 'woman professional' },
  { name: 'David Chen', role: 'Lead Developer', image: 'https://placehold.co/400x400.png', aiHint: 'man professional' },
  { name: 'Emily White', role: 'SEO Specialist', image: 'https://placehold.co/400x400.png', aiHint: 'woman smiling' },
  { name: 'Chris Lee', role: 'Mobile App Developer', image: 'https://placehold.co/400x400.png', aiHint: 'man developer' },
  { name: 'Sarah Brown', role: 'Project Manager', image: 'https://placehold.co/400x400.png', aiHint: 'woman manager' },
];

export function TeamCarousel() {
  return (
    <Carousel
      opts={{
        align: "start",
        loop: true,
      }}
      plugins={[
        Autoplay({
          delay: 3000,
          stopOnInteraction: true,
        }),
      ]}
      className="w-full max-w-sm sm:max-w-xl md:max-w-3xl lg:max-w-5xl mx-auto"
    >
      <CarouselContent>
        {teamMembers.map((member) => (
          <CarouselItem key={member.name} className="sm:basis-1/2 md:basis-1/3 lg:basis-1/4 p-4">
             <div className="relative group overflow-hidden rounded-lg h-full">
              <Image src={member.image} data-ai-hint={member.aiHint} alt={member.name} width={400} height={400} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-4">
                <h3 className="text-xl font-bold text-white">{member.name}</h3>
                <p className="text-primary">{member.role}</p>
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="text-primary hover:bg-primary/20 hover:text-primary -left-4"/>
      <CarouselNext className="text-primary hover:bg-primary/20 hover:text-primary -right-4"/>
    </Carousel>
  );
}
