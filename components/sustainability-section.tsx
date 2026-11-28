export default function SustainabilitySection() {
  const points = [
    'Controlled environments',
    'Resource efficiency',
    'Reduced agricultural waste',
    'Responsible sourcing',
    'Circular biological systems'
  ];

  return (
    <section className="py-24 bg-invitro-white border-t border-invitro-sage/20">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold mb-12 text-center text-invitro-charcoal">Sustainability Commitment</h2>
        <div className="max-w-2xl mx-auto bg-invitro-sage/10 p-8 rounded-lg">
          <ul className="space-y-4">
            {points.map(point => (
              <li key={point} className="flex items-center text-lg text-invitro-charcoal">
                <svg className="w-6 h-6 text-invitro-green mr-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
