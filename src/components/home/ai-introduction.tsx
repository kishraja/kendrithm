'use client';

import { useState, useEffect } from 'react';
import { generatePersonalizedIntroduction, PersonalizedIntroductionOutput } from '@/ai/flows/personalized-introduction';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { BrainCircuit } from 'lucide-react';

const personas = [
  'Startup Founder',
  'Marketing Manager',
  'E-commerce Store Owner',
  'Local Business Owner',
];

export default function AiIntroduction() {
  const [persona, setPersona] = useState(personas[0]);
  const [introduction, setIntroduction] = useState<PersonalizedIntroductionOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function getIntroduction() {
      setIsLoading(true);
      try {
        const result = await generatePersonalizedIntroduction({
          userPersona: persona,
          pageContext: 'The main landing page of Kendrithm, a digital marketing and web development agency.',
          otherContentLength: 500,
        });
        setIntroduction(result);
      } catch (error) {
        console.error('Error generating introduction:', error);
        setIntroduction({
          introduction: 'Welcome to Kendrithm! We are a digital marketing agency that helps businesses grow online. Explore our services to see how we can help you.',
          reasoning: 'Failed to generate a personalized introduction. Displaying a generic fallback message.'
        });
      } finally {
        setIsLoading(false);
      }
    }
    getIntroduction();
  }, [persona]);

  return (
    <section className="py-12 md:py-24">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl bg-gradient-to-br from-gray-50 to-gray-400 bg-clip-text text-transparent">
            A Message Just For You
          </h2>
          <div className="mt-4">
            <Label htmlFor="persona-select" className="text-lg">Who are you?</Label>
            <Select onValueChange={setPersona} defaultValue={persona}>
              <SelectTrigger id="persona-select" className="w-[280px] mt-2">
                <SelectValue placeholder="Select your persona" />
              </SelectTrigger>
              <SelectContent>
                {personas.map((p) => (
                  <SelectItem key={p} value={p}>
                    {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BrainCircuit className="text-primary" />
              Your Personalized Welcome
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-2">
                <div className="h-4 bg-primary/20 rounded w-3/4 animate-pulse"></div>
                <div className="h-4 bg-primary/20 rounded w-1/2 animate-pulse"></div>
              </div>
            ) : (
              <p className="text-lg text-muted-foreground">{introduction?.introduction}</p>
            )}
            
            {!isLoading && introduction && (
              <details className="mt-4 text-sm">
                <summary className="cursor-pointer text-primary hover:underline">AI Reasoning</summary>
                <p className="mt-2 text-muted-foreground/80 font-code p-3 bg-background/50 rounded-md border border-primary/10">
                  {introduction.reasoning}
                </p>
              </details>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
