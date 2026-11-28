import React from 'react';
import { ArrowRight, CheckCircle2, MessageSquare, Sparkles, Package } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { ScrollReveal } from '../ui/ScrollReveal';

export const PackagesSection: React.FC = () => {
  const { data: portfolioData } = usePortfolio();
  const contact = portfolioData.contact || ({} as any);
  const cleanWhatsAppNumber = (contact.whatsappNumber || contact.whatsapp || '').replace(/[^0-9]/g, '');
  const packages = portfolioData.packages || [];

  if (packages.length === 0) return null;

  return (
    <section id="packages" className="py-14 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto border-t border-[#0D0D0D]/10 relative bg-[#ECEBE8]">
      {/* Header */}
      <div className="mb-8 sm:mb-12 relative space-y-4 sm:space-y-6">
        <ScrollReveal direction="down">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1 sm:py-1.5 bg-[#E63E26]/10 border border-[#E63E26]/30 rounded-full text-[11px] sm:text-xs font-mono text-[#E63E26] font-bold">
            <Sparkles className="w-3.5 h-3.5 text-[#E63E26]" />
            <span>04 / WAYS TO WORK TOGETHER</span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2 className="text-2xl sm:text-5xl md:text-6xl font-display font-black uppercase tracking-tight text-[#0D0D0D] leading-[1.08]">
            PICK A FORMAT. <br />
            <span className="text-[#E63E26]">GET A CUSTOM QUOTE.</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="pt-1 sm:pt-2 border-l-2 border-[#E63E26] pl-4 sm:pl-5">
            <p className="text-xs sm:text-sm md:text-base text-[#4A4A4F] font-sans leading-relaxed max-w-2xl">
              Every project is priced per brief. Your footage, goals and deadline shape the quote. One-off edits, or a monthly engine that keeps your content consistent.
            </p>
          </div>
        </ScrollReveal>
      </div>

      {/* Package Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-6 relative">
        {packages.map((pkg, index) => (
          <ScrollReveal key={pkg.number} delay={0.05 * index}>
            <div
              className={`group h-full rounded-xl sm:rounded-2xl border transition-all duration-300 overflow-hidden flex flex-col shadow-sm hover:shadow-md ${
                pkg.highlight
                  ? 'bg-[#0D0D0D] border-[#0D0D0D] hover:border-[#E63E26]'
                  : 'bg-white border-[#0D0D0D]/15 hover:border-[#E63E26]/60'
              }`}
            >
              <div className="p-4 sm:p-6 flex flex-col gap-4 sm:gap-5 grow">
                {/* Number + Badge */}
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`w-9 h-9 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${
                      pkg.highlight
                        ? 'bg-[#E63E26] text-white'
                        : 'bg-[#0D0D0D] text-white group-hover:bg-[#E63E26]'
                    }`}
                  >
                    <Package className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </div>
                  {pkg.badge && (
                    <span
                      className={`px-2.5 py-1 rounded-full text-[9px] sm:text-[10px] font-mono font-bold tracking-wider uppercase border ${
                        pkg.highlight
                          ? 'border-[#E63E26]/50 bg-[#E63E26]/15 text-[#E63E26]'
                          : 'border-[#0D0D0D]/12 bg-[#ECEBE8] text-[#0D0D0D]'
                      }`}
                    >
                      {pkg.badge}
                    </span>
                  )}
                </div>

                {/* Title */}
                <div>
                  <span className="font-mono text-[10px] sm:text-xs font-bold text-[#E63E26] tracking-wider block mb-1">
                    OPTION #{pkg.number}
                  </span>
                  <h3
                    className={`text-lg sm:text-2xl font-display font-black uppercase tracking-tight transition-colors ${
                      pkg.highlight ? 'text-white' : 'text-[#0D0D0D] group-hover:text-[#E63E26]'
                    }`}
                  >
                    {pkg.name}
                  </h3>
                  <p
                    className={`text-[11px] sm:text-sm font-mono mt-1 ${
                      pkg.highlight ? 'text-neutral-300' : 'text-[#76767D]'
                    }`}
                  >
                    {pkg.tagline}
                  </p>
                </div>

                {/* Features */}
                <ul className="space-y-2 sm:space-y-2.5">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E63E26] shrink-0 mt-0.5" />
                      <span
                        className={`text-[11px] sm:text-sm font-sans leading-relaxed ${
                          pkg.highlight ? 'text-neutral-200' : 'text-[#4A4A4F]'
                        }`}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <div className={`pt-3 sm:pt-4 mt-auto border-t ${pkg.highlight ? 'border-white/10' : 'border-[#0D0D0D]/10'}`}>
                  <a
                    href={`https://wa.me/${cleanWhatsAppNumber}?text=Hi%20${encodeURIComponent(portfolioData.brandName)}%2C%20I%20saw%20your%20${encodeURIComponent(pkg.name)}%20option%20and%20want%20a%20custom%20quote%20for%20my%20project.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex w-full items-center justify-center gap-1.5 px-3 sm:px-4 py-2.5 rounded-lg text-[11px] sm:text-xs font-mono font-bold tracking-wider uppercase transition-all duration-200 shadow-sm ${
                      pkg.highlight
                        ? 'bg-[#E63E26] hover:bg-[#c9321c] text-white'
                        : 'bg-[#0D0D0D] hover:bg-[#E63E26] text-white'
                    }`}
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span className="truncate">{pkg.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                  <p
                    className={`text-center text-[9px] sm:text-[10px] font-mono mt-2 uppercase tracking-wider ${
                      pkg.highlight ? 'text-neutral-400' : 'text-[#76767D]'
                    }`}
                  >
                    Pricing based on your brief
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};
