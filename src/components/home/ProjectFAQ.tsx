import React from 'react';
import { ArrowUpRight, MessageSquare } from 'lucide-react';

const questions = [
  ['What should I send for a quote?', 'Share the type and number of videos, approximate length, footage links, a reference edit and your deadline. These details help shape a quote for your brief.'],
  ['Can we start with one video?', 'Yes. Choose a single project if you want to start small, or discuss a monthly editing plan if you need content regularly.'],
  ['How are monthly plans priced?', 'There is no fixed price list. The amount of footage, editing style, number of deliverables and timeline shape your custom quote.'],
  ['What about revisions and delivery?', 'We agree the scope, revision rounds, file formats and delivery dates before the project starts. Include any must-have requirements in your brief.'],
];

export const ProjectFAQ: React.FC = () => (
  <section id="project-faq" className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-14 sm:py-24 border-t border-black/10">
    <div className="grid md:grid-cols-2 gap-8 md:gap-20">
      <div>
        <p className="font-mono text-xs font-bold tracking-widest text-[#E63E26] mb-4">BEFORE WE START</p>
        <h2 className="font-display font-black text-3xl sm:text-5xl uppercase leading-tight">Your footage.<br /><span className="text-[#E63E26]">Our next edit.</span></h2>
        <p className="text-sm text-black/65 mt-5 max-w-sm leading-relaxed">Have a reference in mind? Send it with your brief. Let's work out the right edit for your audience.</p>
        <a href="mailto:fr4xtyworks@gmail.com" className="inline-flex items-center gap-2 mt-6 font-mono text-xs font-bold border-b border-black pb-2">SEND YOUR BRIEF <ArrowUpRight size={16} /></a>
      </div>
      <div className="divide-y divide-black/15">
        {questions.map(([question, answer], index) => (
          <details key={question} className="group py-5" open={index === 0}>
            <summary className="cursor-pointer text-sm sm:text-base font-bold flex justify-between gap-4 list-none">{question}<span className="text-[#E63E26] group-open:rotate-45 transition-transform" aria-hidden="true">+</span></summary>
            <p className="text-sm text-black/65 leading-relaxed mt-4 pr-4">{answer}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export const MobileProjectBar: React.FC = () => (
  <div className="md:hidden fixed bottom-0 inset-x-0 z-50 px-4 pt-3 bg-[#ECEBE8]/95 backdrop-blur border-t border-black/10" style={{ paddingBottom: 'max(12px, env(safe-area-inset-bottom))' }}>
    <a href="/#contact" className="flex items-center justify-center gap-2 py-3 rounded-lg bg-[#0D0D0D] text-white text-xs font-mono font-bold tracking-wide"><MessageSquare size={16} /> LET'S TALK ABOUT YOUR EDIT <ArrowUpRight size={16} /></a>
  </div>
);
