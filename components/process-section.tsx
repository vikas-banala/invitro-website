export default function ProcessSection() {
  const steps = ['SELECT', 'CULTURE', 'CULTIVATE', 'EXTRACT', 'REFINE', 'APPLY'];
  
  return (
    <section id="research" className="py-24 bg-invitro-sage/10 relative">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold mb-16 text-center text-invitro-charcoal">Research Process</h2>
        
        <div className="flex flex-col md:flex-row justify-between items-center relative z-10">
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-invitro-sage -z-10 -translate-y-1/2"></div>
          
          {steps.map((step, idx) => (
            <div key={step} className="flex flex-col items-center mb-8 md:mb-0 bg-invitro-white p-4 rounded-full border-2 border-invitro-green shadow-sm w-24 h-24 justify-center relative">
              <span className="text-xs font-bold text-invitro-green tracking-wider">{step}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
