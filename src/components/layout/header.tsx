
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { Mountain, X } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const services = [
  {
    title: "Web Design & Development",
    href: "/services/web-development",
    description: "Crafting beautiful, responsive, and high-performing websites.",
  },
  {
    title: "SEO Services",
    href: "/services/seo",
    description: "Boosting your visibility on search engines to attract organic traffic.",
  },
  {
    title: "SEM Services",
    href: "/services/sem",
    description: "Strategic search engine marketing to drive targeted leads.",
  },
  {
    title: "Social Media Marketing",
    href: "/services/smm",
    description: "Engaging your audience and building a strong social media presence.",
  },
  {
    title: "Performance Marketing",
    href: "/services/performance-marketing",
    description: "Data-driven campaigns on Google & Meta for maximum ROI.",
  },
  {
    title: "Mobile App Development",
    href: "/services/mobile-app-development",
    description: "Building native and cross-platform mobile apps for iOS and Android.",
  }
];

const AnimatedHamburgerIcon = ({ open }: { open: boolean }) => (
  <div className={cn("hamburger", open && "open")}>
    <div className="hamburger-top"></div>
    <div className="hamburger-middle"></div>
    <div className="hamburger-bottom"></div>
  </div>
);

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled ? "bg-background/80 backdrop-blur-lg border-b border-primary/10" : "bg-transparent"
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <Mountain className="h-6 w-6 text-primary" />
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Kendrithm</span>
        </Link>
        <NavigationMenu className="hidden lg:flex">
          <NavigationMenuList>
            {navLinks.map((link) => (
              <NavigationMenuItem key={link.href}>
                <Link href={link.href} legacyBehavior passHref>
                  <NavigationMenuLink active={pathname === link.href} className={navigationMenuTriggerStyle()}>
                    {link.label}
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            ))}
            <NavigationMenuItem>
              <NavigationMenuTrigger>Services</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
                  {services.map((component) => (
                    <ListItem key={component.title} title={component.title} href={component.href}>
                      {component.description}
                    </ListItem>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
        <div className="flex items-center gap-4">
          <Button asChild className="hidden lg:flex btn-gradient-accent">
            <Link href="/contact">Get Consultation</Link>
          </Button>
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden text-foreground">
                <AnimatedHamburgerIcon open={isMobileMenuOpen} />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background/95 w-full h-full p-0 flex flex-col"
                // Hiding the default close button
                onInteractOutside={(e) => { e.preventDefault(); }}
            >
                <div className="flex justify-between items-center p-6 border-b border-primary/20">
                     <Link href="/" className="flex items-center gap-2 font-bold text-xl">
                        <Mountain className="h-6 w-6 text-primary" />
                        <span>Kendrithm</span>
                    </Link>
                    <SheetClose asChild>
                        <Button variant="ghost" size="icon">
                            <X className="h-6 w-6" />
                            <span className="sr-only">Close menu</span>
                        </Button>
                    </SheetClose>
                </div>
                <nav className="flex flex-col flex-1 p-8 gap-4 text-left">
                    {navLinks.map((link) => (
                      <SheetClose asChild key={link.href}>
                        <Link
                            href={link.href}
                            className={cn(
                            "text-lg font-medium transition-colors hover:text-primary",
                            pathname === link.href && "text-primary"
                            )}
                        >
                            {link.label}
                        </Link>
                      </SheetClose>
                    ))}
                    <Accordion type="single" collapsible className="w-full text-left border-none">
                        <AccordionItem value="services" className="border-b-0">
                            <AccordionTrigger className="text-lg font-medium justify-start gap-2 py-2 [&[data-state=open]>svg]:rotate-180 hover:no-underline hover:text-primary transition-colors">
                            Services
                            </AccordionTrigger>
                            <AccordionContent className="pl-4">
                                <div className="flex flex-col gap-4 mt-2">
                                {services.map((service) => (
                                    <SheetClose asChild key={service.href}>
                                        <Link href={service.href} className="text-base text-muted-foreground hover:text-primary transition-colors">
                                        {service.title}
                                        </Link>
                                    </SheetClose>
                                ))}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </nav>
                 <div className="p-8 mt-auto">
                    <SheetClose asChild>
                        <Button asChild size="lg" className="w-full btn-gradient-accent text-left justify-start">
                            <Link href="/contact">Get Consultation</Link>
                        </Button>
                    </SheetClose>
                </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

const ListItem = React.forwardRef<React.ElementRef<"a">, React.ComponentPropsWithoutRef<"a">>(
  ({ className, title, children, ...props }, ref) => {
    return (
      <li>
        <NavigationMenuLink asChild>
          <a
            ref={ref}
            className={cn(
              "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
              className
            )}
            {...props}
          >
            <div className="text-sm font-medium leading-none">{title}</div>
            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">{children}</p>
          </a>
        </NavigationMenuLink>
      </li>
    );
  }
);
ListItem.displayName = "ListItem";
