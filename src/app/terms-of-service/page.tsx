import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service - Kendrithm',
  description: 'Read the Terms of Service for using the Kendrithm website.',
};

export default function TermsOfServicePage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-24 max-w-4xl">
      <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl mb-8">Terms of Service</h1>
      <div className="prose prose-invert max-w-none text-muted-foreground space-y-6">
        <p>Last updated: {new Date().toLocaleDateString()}</p>

        <h2 className="text-2xl font-bold text-foreground">1. Agreement to Terms</h2>
        <p>
          By using our website, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website.
        </p>

        <h2 className="text-2xl font-bold text-foreground">2. Intellectual Property Rights</h2>
        <p>
          The content on our website, including text, graphics, logos, and images, is the property of Kendrithm or its content suppliers and is protected by copyright and other intellectual property laws. You may not use, reproduce, or distribute any content from our website without our prior written permission.
        </p>

        <h2 className="text-2xl font-bold text-foreground">3. User Conduct</h2>
        <p>
          You agree not to use the website for any unlawful purpose or in any way that could damage, disable, or impair the website. You agree not to attempt to gain unauthorized access to any part of the website or any systems or networks connected to the website.
        </p>

        <h2 className="text-2xl font-bold text-foreground">4. Limitation of Liability</h2>
        <p>
          Kendrithm will not be liable for any damages of any kind arising from the use of this site, including, but not limited to direct, indirect, incidental, punitive, and consequential damages.
        </p>
        
        <h2 className="text-2xl font-bold text-foreground">5. Changes to Terms</h2>
        <p>
            We reserve the right to make changes to these Terms of Service at any time. Your continued use of the website following the posting of changes will mean that you accept and agree to the changes.
        </p>

        <h2 className="text-2xl font-bold text-foreground">6. Contact Us</h2>
        <p>
          If you have any questions about these Terms of Service, please contact us at contact@kendrithm.com.
        </p>
      </div>
    </div>
  );
}
