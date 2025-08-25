import Link from "next/link";
import { Mountain, Linkedin, Twitter, Instagram, Facebook } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

export function Footer() {
  return (
    <footer className="glass-card mt-20 py-12">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4 md:px-6">
        <div className="flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <Mountain className="h-6 w-6 text-primary" />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Kendrithm</span>
          </Link>
          <p className="text-muted-foreground">Web Development & Digital Marketing Services That Drive Real Growth.</p>
          <div className="mt-4">
            <h4 className="font-semibold mb-2">Subscribe to our newsletter</h4>
            <form className="flex gap-2">
              <Input type="email" placeholder="Enter your email" className="bg-background/50 border-primary/20"/>
              <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90">Subscribe</Button>
            </form>
          </div>
        </div>
        <div className="md:justify-self-center">
          <h4 className="font-semibold mb-4 text-lg">Quick Links</h4>
          <ul className="space-y-2">
            <li><Link href="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link></li>
            <li><Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">About Us</Link></li>
            <li><Link href="/services" className="text-muted-foreground hover:text-primary transition-colors">Services</Link></li>
            <li><Link href="/blog" className="text-muted-foreground hover:text-primary transition-colors">Blog</Link></li>
            <li><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-lg">Follow Us</h4>
          <div className="flex space-x-4">
            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin /></Link>
            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors"><Twitter /></Link>
            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors"><Instagram /></Link>
            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors"><Facebook /></Link>
          </div>
        </div>
      </div>
      <div className="container mx-auto mt-8 pt-8 border-t border-primary/20 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Kendrithm. All rights reserved. <Link href="/privacy-policy" className="hover:text-primary transition-colors underline-offset-4 hover:underline">Privacy Policy</Link> | <Link href="/terms-of-service" className="hover:text-primary transition-colors underline-offset-4 hover:underline">Terms of Service</Link></p>
      </div>
    </footer>
  );
}
