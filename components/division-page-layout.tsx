'use client';

import SiteHeader from './site-header';
import SiteFooter from './site-footer';
import ContactSection from './contact-section';

export interface StatItem {
  label: string;
  value: string;
}

interface DivisionPageLayoutProps {
  eyebrow: string;
  title: string;
  vision: string;
  chips?: string[];
  ctaLabel?: string;
  ctaSubject?: string;
  stats?: StatItem[];
  children: React.ReactNode;
}

export function triggerEnquiry(subject: string) {
  window.dispatchEvent(new CustomEvent('invitro:enquire', { detail: subject }));
}

export default function DivisionPageLayout({
  eyebrow,
  title,
  vision,
  chips,
  ctaLabel,
  ctaSubject,
  stats,
  children,
}: DivisionPageLayoutProps) {
  return (
    <main className="min-h-screen bg-invitro-white text-invitro-charcoal selection:bg-invitro-sage selection:text-invitro-white">
      <SiteHeader />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-invitro-white border-b border-invitro-sage/20">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-invitro-amber mb-4">
            {eyebrow}
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-invitro-green mb-6 tracking-tight">
            {title}
          </h1>
          <p className="text-lg md:text-xl text-invitro-charcoal/80 max-w-3xl mx-auto leading-relaxed">
            {vision}
          </p>

          {chips && chips.length > 0 && (
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              {chips.map((chip) => (
                <span
                  key={chip}
                  className="px-4 py-1.5 rounded-full text-sm font-medium bg-invitro-green/10 text-invitro-green border border-invitro-sage/30"
                >
                  {chip}
                </span>
              ))}
            </div>
          )}

          {ctaLabel && (
            <div className="mt-8">
              <button
                type="button"
                onClick={() => triggerEnquiry(ctaSubject || title)}
                className="px-8 py-3 rounded bg-invitro-green text-invitro-white font-semibold hover:bg-invitro-amber hover:text-invitro-charcoal transition-colors"
              >
                {ctaLabel}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Stats Bar */}
      {stats && stats.length > 0 && (
        <section className="bg-invitro-green text-invitro-white py-8">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 text-center">
              {stats.map((stat) => (
                <div key={stat.label} className="px-2">
                  <div className="text-2xl md:text-3xl font-bold text-invitro-amber">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm text-invitro-white/80 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {children}

      <ContactSection />
      <SiteFooter />
    </main>
  );
}
