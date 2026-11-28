export default function ProductsSection() {
  const products = [
    'Value Compound Extraction',
    'Functional Powders',
    'Mushroom Extracts',
    'Nano Gel Formulations',
    'Purified Active Compounds'
  ];

  return (
    <section id="products" className="py-24 bg-invitro-charcoal text-invitro-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-16 text-invitro-amber">Products & Output</h2>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto text-lg md:text-xl">
          {products.map(product => (
            <li key={product} className="py-4 border-b border-invitro-sage/30 text-invitro-white/90">
              {product}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
