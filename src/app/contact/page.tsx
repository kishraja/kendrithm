import { ContactForm } from '@/components/contact/contact-form';
import { Mail, Phone, MapPin } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us - Kendrithm',
  description: 'Get in touch with Kendrithm for a free consultation on our digital marketing and web development services.',
};

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">Contact Us</h1>
        <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed mt-4">
          We're here to help. Reach out to us with any questions or to start your project.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="glass-card p-8">
          <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
          <ContactForm />
        </div>
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
            <div className="space-y-4 text-lg">
              <div className="flex items-center gap-4">
                <Mail className="w-6 h-6 text-primary" />
                <a href="mailto:contact@kendrithm.com" className="hover:text-primary">contact@kendrithm.com</a>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="w-6 h-6 text-primary" />
                <a href="tel:+1234567890" className="hover:text-primary">+1 (234) 567-890</a>
              </div>
              <div className="flex items-center gap-4">
                <MapPin className="w-6 h-6 text-primary" />
                <span>123 Digital Avenue, Web City, 45678</span>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-4">Our Location</h2>
            <div className="aspect-video rounded-lg overflow-hidden border-2 border-primary/20">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.256285098907!2d-73.98824208459388!3d40.756461979327!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6434221%3A0x71e984f67a233e79!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1681503456789!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
