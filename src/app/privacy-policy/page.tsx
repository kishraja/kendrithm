import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy - Kendrithm',
  description: 'Read the privacy policy for Kendrithm to understand how we collect, use, and protect your data.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-24 max-w-4xl">
      <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl mb-8">Privacy Policy</h1>
      <div className="prose prose-invert max-w-none text-muted-foreground space-y-6">
        <p>Last updated: {new Date().toLocaleDateString()}</p>
        
        <h2 className="text-2xl font-bold text-foreground">1. Introduction</h2>
        <p>
          Welcome to Kendrithm. We are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.
        </p>

        <h2 className="text-2xl font-bold text-foreground">2. Information We Collect</h2>
        <p>
          We may collect personal information from you such as your name, email address, and phone number when you voluntarily provide it to us through our contact form or other interactions with our site. We may also collect non-personal information, such as browser type, operating system, and web pages visited to help us manage our website.
        </p>

        <h2 className="text-2xl font-bold text-foreground">3. Use of Your Information</h2>
        <p>
          We may use the information we collect from you to:
          <ul>
            <li>Provide, operate, and maintain our website.</li>
            <li>Improve, personalize, and expand our website.</li>
            <li>Understand and analyze how you use our website.</li>
            <li>Communicate with you, either directly or through one of our partners, including for customer service, to provide you with updates and other information relating to the website, and for marketing and promotional purposes.</li>
            <li>Send you emails.</li>
            <li>Find and prevent fraud.</li>
          </ul>
        </p>
        
        <h2 className="text-2xl font-bold text-foreground">4. Security of Your Information</h2>
        <p>
            We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable, and no method of data transmission can be guaranteed against any interception or other type of misuse.
        </p>

        <h2 className="text-2xl font-bold text-foreground">5. Contact Us</h2>
        <p>
          If you have questions or comments about this Privacy Policy, please contact us at contact@kendrithm.com.
        </p>
      </div>
    </div>
  );
}
