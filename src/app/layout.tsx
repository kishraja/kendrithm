import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: 'Kendrithm - The Digital Marketing Agency',
  description: 'Kendrithm offers expert web development and digital marketing services with a free consultation to grow your business online with smart strategies.',
  keywords: ['Website design', 'SEO', 'SEM', 'SMM', 'Performance Marketing'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&family=Source+Code+Pro&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground">
        <Header />
        <main className="page-transition">{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
