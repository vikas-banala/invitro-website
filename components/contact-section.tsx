'use client';
import { useEffect, useState } from 'react';

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const onEnquire = (event: Event) => {
      const subject = (event as CustomEvent<string>).detail;
      if (!subject) return;
      setSubmitted(false);
      setMessage(`Enquiry regarding: ${subject}\n\n`);
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    };
    window.addEventListener('invitro:enquire', onEnquire);
    return () => window.removeEventListener('invitro:enquire', onEnquire);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-invitro-green text-invitro-white">
      <div className="container mx-auto px-6 max-w-xl">
        <h2 className="text-4xl font-bold mb-8 text-center text-invitro-amber">Partner With Us</h2>
        
        {submitted ? (
          <div className="bg-invitro-white text-invitro-green p-8 rounded-lg text-center">
            <h3 className="text-2xl font-bold mb-2">Message Sent</h3>
            <p>Thank you for reaching out. Our team will contact you shortly.</p>
            <button onClick={() => setSubmitted(false)} className="mt-6 text-sm underline text-invitro-sage">
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2 text-invitro-white">Name</label>
              <input required type="text" id="name" className="w-full px-4 py-3 bg-invitro-white/10 border border-invitro-sage/30 rounded focus:outline-none focus:border-invitro-amber text-invitro-white" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2 text-invitro-white">Email</label>
              <input required type="email" id="email" className="w-full px-4 py-3 bg-invitro-white/10 border border-invitro-sage/30 rounded focus:outline-none focus:border-invitro-amber text-invitro-white" />
            </div>
            <div>
              <label htmlFor="company" className="block text-sm font-medium mb-2 text-invitro-white">Company</label>
              <input type="text" id="company" className="w-full px-4 py-3 bg-invitro-white/10 border border-invitro-sage/30 rounded focus:outline-none focus:border-invitro-amber text-invitro-white" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2 text-invitro-white">Message</label>
              <textarea required id="message" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} className="w-full px-4 py-3 bg-invitro-white/10 border border-invitro-sage/30 rounded focus:outline-none focus:border-invitro-amber text-invitro-white"></textarea>
            </div>
            <button type="submit" className="w-full bg-invitro-amber text-invitro-charcoal font-bold py-3 px-6 rounded hover:bg-white transition-colors focus-visible:ring-4 focus-visible:ring-invitro-sage outline-none">
              Send Message
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
