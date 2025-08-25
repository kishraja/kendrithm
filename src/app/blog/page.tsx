
"use client";

import { useState, useMemo } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

// Metadata needs to be exported from the page, but since we are making this a client component,
// we can't export it directly. We can keep a separate metadata export for static analysis.
export const metadata: Metadata = {
  title: 'Blog - Kendrithm',
  description: 'Insights and articles on digital marketing, SEO, SEM, SMM, and web development from the experts at Kendrithm.',
};

const blogPosts = [
  {
    title: 'The Ultimate Guide to SEO in 2024',
    category: 'SEO',
    excerpt: 'Search Engine Optimization is constantly evolving. Stay ahead of the curve with our comprehensive guide to the latest trends and strategies.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'chart graph',
    slug: 'seo-guide-2024',
  },
  {
    title: '5 Common Google Ads Mistakes and How to Fix Them',
    category: 'SEM',
    excerpt: 'Are your Google Ads campaigns underperforming? You might be making one of these common mistakes. Here\'s how to fix them and boost your ROI.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'computer screen',
    slug: 'google-ads-mistakes',
  },
  {
    title: 'Building a Community: The Power of Social Media Marketing',
    category: 'SMM',
    excerpt: 'Social media is more than just posting updates. Learn how to build a thriving community around your brand and turn followers into loyal customers.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'social media',
    slug: 'smm-community-building',
  },
  {
    title: 'Why Your Business Needs a Website Redesign',
    category: 'Web Development',
    excerpt: 'An outdated website can hurt your brand and sales. Discover the key signs that indicate it\'s time for a website redesign.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'website design',
    slug: 'website-redesign-signs',
  },
  {
    title: 'Getting Started with React Native for Mobile Apps',
    category: 'Mobile Development',
    excerpt: 'A beginner-friendly guide to building your first cross-platform mobile application using React Native.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'mobile phone development',
    slug: 'react-native-guide',
  },
];

const categories = ['All', 'SEO', 'SEM', 'SMM', 'Web Development', 'Mobile Development'];

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPosts = useMemo(() => {
    return blogPosts.filter(post => {
      const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
      const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) || post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, activeCategory]);

  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
      <section className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">Digital Insights</h1>
        <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed mt-4">
          Your source for the latest news, tips, and trends in the digital world.
        </p>
      </section>
      
      <section className="mb-12">
        <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
            <Input 
              placeholder="Search articles..." 
              className="bg-background/50"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
        <div className="flex justify-center gap-2 mt-4 flex-wrap">
            {categories.map(category => (
                <Button 
                    key={category}
                    variant="ghost"
                    onClick={() => setActiveCategory(category)}
                    className={cn(
                        activeCategory === category && 'bg-primary/20 text-primary'
                    )}
                >
                    {category}
                </Button>
            ))}
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <Link href={`/blog/${post.slug}`} key={post.title} className="block h-full">
              <Card className="glass-card h-full flex flex-col group overflow-hidden transition-all duration-300 transform hover:-translate-y-2 hover:border-primary">
                <CardHeader className="p-0">
                  <Image src={post.image} data-ai-hint={post.aiHint} alt={post.title} width={600} height={400} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
                </CardHeader>
                <CardContent className="p-6 flex-grow">
                  <span className="text-primary font-semibold text-sm">{post.category}</span>
                  <CardTitle className="mt-2">{post.title}</CardTitle>
                  <p className="text-muted-foreground mt-2 line-clamp-3">{post.excerpt}</p>
                </CardContent>
                <CardFooter className="p-6 pt-0 mt-auto">
                  <span className="font-semibold text-accent flex items-center gap-2">
                    Read More <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </CardFooter>
              </Card>
            </Link>
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <h3 className="text-2xl font-bold">No posts found</h3>
            <p className="text-muted-foreground mt-2">Try adjusting your search or filters.</p>
          </div>
        )}
      </section>
    </div>
  );
}
