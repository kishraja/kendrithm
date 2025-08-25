
import type { Metadata } from 'next';
import { BlogList } from '@/components/blog/blog-list';

export const metadata: Metadata = {
  title: 'Blog - Kendrithm',
  description: 'Insights and articles on digital marketing, SEO, SEM, SMM, and web development from the experts at Kendrithm.',
};

export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
      <section className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">Digital Insights</h1>
        <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed mt-4">
          Your source for the latest news, tips, and trends in the digital world.
        </p>
      </section>
      
      <BlogList />

    </div>
  );
}
