import Link from 'next/link';
import TissueCultureIcon from './svg/tissue-culture-icon';
import MushroomIcon from './svg/mushroom-icon';
import OilBottleIcon from './svg/oil-bottle-icon';
import NanoGelDropletIcon from './svg/nano-gel-droplet-icon';

export default function CapabilitiesSection() {
  const capabilities = [
    { name: 'Plant Tissue Culture', href: '/plant-tissue-culture', icon: TissueCultureIcon },
    { name: 'Mushroom Cultivation', href: '/mushroom-cultivation', icon: MushroomIcon },
    { name: 'Value Compound Extraction', href: '/extraction', icon: OilBottleIcon },
    { name: 'Nano Gel Technology', href: '/nano-gel', icon: NanoGelDropletIcon }
  ];

  return (
    <section id="capabilities" className="py-24 bg-invitro-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold mb-16 text-center text-invitro-charcoal">Core Capabilities</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {capabilities.map((cap) => (
            <Link
              key={cap.name}
              href={cap.href}
              className="p-8 border border-invitro-sage/30 rounded-lg hover:border-invitro-amber transition-colors group flex flex-col"
            >
              <cap.icon className="w-16 h-16 text-invitro-green mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-invitro-charcoal mb-3">{cap.name}</h3>
              <span className="mt-auto text-sm font-semibold text-invitro-green group-hover:text-invitro-amber transition-colors">
                Explore →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
