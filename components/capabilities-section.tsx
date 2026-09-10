import TissueCultureIcon from './svg/tissue-culture-icon';
import MushroomIcon from './svg/mushroom-icon';
import OilBottleIcon from './svg/oil-bottle-icon';
import NanoGelDropletIcon from './svg/nano-gel-droplet-icon';

export default function CapabilitiesSection() {
  const capabilities = [
    { name: 'Plant Tissue Culture', icon: TissueCultureIcon },
    { name: 'Mushroom Cultivation', icon: MushroomIcon },
    { name: 'Value Compound Extraction', icon: OilBottleIcon },
    { name: 'Nano Gel Technology', icon: NanoGelDropletIcon }
  ];

  return (
    <section id="capabilities" className="py-24 bg-invitro-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold mb-16 text-center text-invitro-charcoal">Core Capabilities</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {capabilities.map((cap) => (
            <div key={cap.name} className="p-8 border border-invitro-sage/30 rounded-lg hover:border-invitro-amber transition-colors group">
              <cap.icon className="w-16 h-16 text-invitro-green mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-invitro-charcoal">{cap.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
