import Link from 'next/link';
import DivisionPageLayout from '@/components/division-page-layout';

const STEPS = [
  {
    num: '01',
    title: 'Formulate',
    text: 'Nano-scale ingredients are blended into a stable, clear gel matrix.',
  },
  {
    num: '02',
    title: 'Place',
    text: 'Plantlets or explants are set directly into the gel.',
  },
  {
    num: '03',
    title: 'Grow',
    text: 'The gel holds water and nutrients close to the roots and releases them as the plant needs them.',
  },
  {
    num: '04',
    title: 'Transfer',
    text: 'Plants grow on in the gel or are moved on to the next stage.',
  },
];

const BENEFITS = [
  {
    title: 'Direct growth',
    desc: 'No separate soil or media preparation step.',
  },
  {
    title: 'Efficient resource use',
    desc: 'Less water and fewer nutrient losses.',
  },
  {
    title: 'Controlled environment',
    desc: 'Consistent, clean conditions for every plant.',
  },
  {
    title: 'Less waste',
    desc: 'A smaller footprint than conventional growing.',
  },
  {
    title: 'Simple handling',
    desc: 'Easy to store, transport and use.',
  },
];

const APPLICATIONS = [
  'Plant tissue culture and plantlet establishment',
  'Ornamental and indoor plants',
  'Research and laboratory use',
  'Controlled-environment and urban growing',
  'Education and demonstration kits',
];

const FORMATS = [
  {
    title: 'Sterile Culture Jars',
    desc: 'Pre-poured, sealed aseptic vessels engineered for direct explant establishment and micro-propagation transfer.',
  },
  {
    title: 'Retail & Ornamental Sleeves',
    desc: 'Clear, display-ready gel vessels designed for indoor ornamentals and low-maintenance urban plant care.',
  },
  {
    title: 'Bulk Laboratory Pouches',
    desc: 'Ready-to-dispense institutional formats for commercial nurseries, research labs, and demonstration kits.',
  },
];

export default function NanoGelPage() {
  return (
    <DivisionPageLayout
      eyebrow="Division 04 · Living Growth Medium"
      title="Nano Gel Technology"
      vision="A living medium where plants grow directly."
      ctaLabel="Enquire About Nano Gel"
      ctaSubject="Nano Gel Technology"
      stats={[
        { value: '100%', label: 'Soil-Free Matrix' },
        { value: 'Ready-to-Use', label: 'No Media Prep' },
        { value: 'Controlled', label: 'Nutrient Release' },
        { value: 'Clear', label: 'Root-Zone Visibility' },
        { value: 'Clean', label: 'Aseptic Stability' },
      ]}
    >
      {/* Intro */}
      <section className="py-16 bg-invitro-white">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-invitro-green mb-6">
            Ready-to-Use Nano-Formulated Medium
          </h2>
          <p className="text-lg text-invitro-charcoal/85 leading-relaxed">
            INVITRO Nano Gel is a nano-formulated gel developed in our laboratory that serves as a
            ready-to-use growing medium. Plants can be established and grown directly in the gel,
            without conventional soil or traditional culture media.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white border-y border-invitro-sage/20">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-3xl font-bold text-invitro-charcoal mb-10 text-center">
            How It Works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="p-6 rounded-lg bg-invitro-white border border-invitro-sage/30 flex flex-col"
              >
                <span className="text-2xl font-bold text-invitro-amber mb-2">{step.num}</span>
                <h3 className="text-lg font-bold text-invitro-green mb-2">{step.title}</h3>
                <p className="text-sm text-invitro-charcoal/80 leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Benefits & Applications */}
      <section className="py-16 bg-invitro-white">
        <div className="container mx-auto px-6 max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="bg-white p-8 rounded-lg border border-invitro-sage/30">
            <h2 className="text-2xl font-bold text-invitro-green mb-6">Key Benefits</h2>
            <ul className="space-y-4">
              {BENEFITS.map((b) => (
                <li key={b.title} className="text-sm leading-relaxed">
                  <strong className="text-invitro-charcoal">{b.title}:</strong>{' '}
                  <span className="text-invitro-charcoal/80">{b.desc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-8 rounded-lg border border-invitro-sage/30">
            <h2 className="text-2xl font-bold text-invitro-green mb-6">Applications</h2>
            <ul className="space-y-4">
              {APPLICATIONS.map((app) => (
                <li key={app} className="flex items-start gap-3 text-sm text-invitro-charcoal/85">
                  <span className="w-2 h-2 rounded-full bg-invitro-amber mt-1.5 shrink-0" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Product Formats */}
      <section className="py-16 bg-white border-t border-invitro-sage/20">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-3xl font-bold text-invitro-charcoal mb-8 text-center">
            Product Formats
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FORMATS.map((fmt) => (
              <div
                key={fmt.title}
                className="p-6 rounded-lg bg-invitro-white border border-invitro-sage/30"
              >
                <h3 className="text-lg font-bold text-invitro-green mb-2">{fmt.title}</h3>
                <p className="text-sm text-invitro-charcoal/80 leading-relaxed">{fmt.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality & Safety + Why It Matters */}
      <section className="py-16 bg-invitro-white border-t border-invitro-sage/20">
        <div className="container mx-auto px-6 max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-lg bg-white border border-invitro-sage/30">
            <h2 className="text-2xl font-bold text-invitro-green mb-4">Quality &amp; Safety</h2>
            <p className="text-sm text-invitro-charcoal/85 leading-relaxed">
              Every batch is formulated in controlled laboratory conditions for pH stability,
              optical clarity, and sterile consistency—providing clean, predictable root-zone
              support free from soil-borne pathogens and particulate contaminants.
            </p>
          </div>

          <div className="p-8 rounded-lg bg-invitro-green text-invitro-white">
            <h2 className="text-2xl font-bold text-invitro-amber mb-4">Why It Matters</h2>
            <p className="text-sm text-invitro-white/85 leading-relaxed mb-5">
              Nano Gel supports our wider mission of controlled cultivation, resource efficiency,
              and reduced agricultural waste. It links directly to our Plant Tissue Culture and
              Value Compound Extraction divisions.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/plant-tissue-culture"
                className="px-4 py-2 rounded text-xs font-semibold bg-invitro-white/15 hover:bg-invitro-amber hover:text-invitro-charcoal transition-colors"
              >
                Plant Tissue Culture →
              </Link>
              <Link
                href="/extraction"
                className="px-4 py-2 rounded text-xs font-semibold bg-invitro-white/15 hover:bg-invitro-amber hover:text-invitro-charcoal transition-colors"
              >
                Value Compound Extraction →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </DivisionPageLayout>
  );
}
