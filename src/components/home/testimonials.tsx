"use client";

import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    quote: "Working with Kendrithm was a game-changer. Our organic traffic increased by 200% in just six months!",
    name: "John Doe",
    title: "CEO, TechCorp",
    avatar: "https://placehold.co/100x100.png",
    aiHint: "man portrait"
  },
  {
    quote: "The new website they built is not only beautiful but also incredibly fast. Our conversion rates have skyrocketed.",
    name: "Jane Smith",
    title: "Founder, StyleHub",
    avatar: "https://placehold.co/100x100.png",
    aiHint: "woman portrait"
  },
  {
    quote: "Their social media campaigns are pure genius. We've never had this level of engagement before.",
    name: "Sam Wilson",
    title: "Marketing Director, Foodies",
    avatar: "https://placehold.co/100x100.png",
    aiHint: "person smiling"
  },
];

export function Testimonials() {
  return (
    <section className="py-12 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">What Our Clients Say</h2>
          <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed">
            Real stories from businesses we've helped thrive.
          </p>
        </div>
        <Carousel
          opts={{ align: "start", loop: true }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2">
                <div className="p-1">
                  <Card className="glass-card h-full">
                    <CardContent className="flex flex-col items-center text-center p-8 gap-6">
                      <p className="text-lg italic text-foreground">"{testimonial.quote}"</p>
                      <div className="flex items-center gap-4">
                        <Image
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          width={60}
                          height={60}
                          data-ai-hint={testimonial.aiHint}
                          className="rounded-full border-2 border-primary"
                        />
                        <div>
                          <p className="font-bold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="text-primary hover:bg-primary/20 hover:text-primary"/>
          <CarouselNext className="text-primary hover:bg-primary/20 hover:text-primary"/>
        </Carousel>
      </div>
    </section>
  );
}
