'use client';
import { useEffect, useState } from 'react';

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const onEnquire = (event: Event) => {
      const subject = (event as CustomEvent<string>).detail;
      if (!subject) return;
      setSubmitted(false);
      setError('');
      setMessage(`Enquiry regarding: ${subject}\n\n`);
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    };
    window.addEventListener('invitro:enquire', onEnquire);
    return () => window.removeEventListener('invitro:enquire', onEnquire);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, company, message }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data?.error || 'Unable to send message. Please email invitrolifescience@gmail.com.');
      } else {
        setSubmitted(true);
        setName('');
        setEmail('');
        setCompany('');
        setMessage('');
      }
    } catch {
      setError('Network error. Please email invitrolifescience@gmail.com directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-invitro-green text-invitro-white">
      <div className="container mx-auto px-6 max-w-xl">
        <h2 className="text-4xl font-bold mb-3 text-center text-invitro-amber">Partner With Us</h2>
        <p className="text-center text-sm text-invitro-white/80 mb-8">
          Contact us directly at{' '}
          <a
            href="mailto:invitrolifescience@gmail.com"
            className="underline text-invitro-amber hover:text-white transition-colors"
          >
            invitrolifescience@gmail.com
          </a>
        </p>

        {submitted ? (
          <div className="bg-invitro-white text-invitro-green p-8 rounded-lg text-center">
            <h3 className="text-2xl font-bold mb-2">Message Sent</h3>
            <p>Thank you for reaching out. Our team will contact you shortly.</p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-6 text-sm underline text-invitro-sage"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-3 rounded bg-red-900/50 border border-red-400/50 text-sm text-white">
                {error}
              </div>
            )}
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2 text-invitro-white">Name</label>
              <input
                required
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 bg-invitro-white/10 border border-invitro-sage/30 rounded focus:outline-none focus:border-invitro-amber text-invitro-white"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2 text-invitro-white">Email</label>
              <input
                required
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-invitro-white/10 border border-invitro-sage/30 rounded focus:outline-none focus:border-invitro-amber text-invitro-white"
              />
            </div>
            <div>
              <label htmlFor="company" className="block text-sm font-medium mb-2 text-invitro-white">Company</label>
              <input
                type="text"
                id="company"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full px-4 py-3 bg-invitro-white/10 border border-invitro-sage/30 rounded focus:outline-none focus:border-invitro-amber text-invitro-white"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2 text-invitro-white">Message</label>
              <textarea
                required
                id="message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-3 bg-invitro-white/10 border border-invitro-sage/30 rounded focus:outline-none focus:border-invitro-amber text-invitro-white"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-invitro-amber text-invitro-charcoal font-bold py-3 px-6 rounded hover:bg-white transition-colors focus-visible:ring-4 focus-visible:ring-invitro-sage outline-none disabled:opacity-60"
            >
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
