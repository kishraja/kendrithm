import Image from 'next/image';

const clients = [
  { name: 'QuantumLeap', logo: 'https://placehold.co/150x75.png', aiHint: 'abstract logo' },
  { name: 'Stellar Solutions', logo: 'https://placehold.co/150x75.png', aiHint: 'tech logo' },
  { name: 'Apex Innovations', logo: 'https://placehold.co/150x75.png', aiHint: 'mountain logo' },
  { name: 'Zenith Dynamics', logo: 'https://placehold.co/150x75.png', aiHint: 'circle logo' },
  { name: 'Nova Enterprises', logo: 'https://placehold.co/150x75.png', aiHint: 'star logo' },
  { name: 'FusionWorks', logo: 'https://placehold.co/150x75.png', aiHint: 'modern logo' },
  { name: 'Pioneer-tech', logo: 'https://placehold.co/150x75.png', aiHint: 'arrow logo' },
  { name: 'SilverLining', logo: 'https://placehold.co/150x75.png', aiHint: 'minimalist logo' },
];

export function Clients() {
  const duplicatedClients = [...clients, ...clients];

  return (
    <section className="py-12 md:py-16 bg-background/50">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-center text-2xl font-semibold text-muted-foreground mb-8">Trusted by industry leaders</h2>
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
          <div className="flex w-max marquee">
            {duplicatedClients.map((client, index) => (
              <div key={index} className="flex items-center justify-center w-64 px-4">
                <Image
                  src={client.logo}
                  alt={client.name}
                  width={150}
                  height={75}
                  data-ai-hint={client.aiHint}
                  className="object-contain grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
