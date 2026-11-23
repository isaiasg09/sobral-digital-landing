import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config';
import { useContent } from '../content/pt';

const EASE = [0.22, 1, 0.36, 1];

export function FAQSection() {
  const { faq } = useContent();
  const [openIndex, setOpenIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative py-20 md:py-28 border-b border-hairline/10"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4, ease: EASE }}
          className="mb-12 md:mb-16"
        >
          <span className="block text-sm text-fg-subtle mb-3">{faq.eyebrow}</span>
          <h2
            id="faq-heading"
            className="font-display font-medium text-3xl md:text-4xl lg:text-[2.75rem] leading-[1.1] tracking-[-0.02em] text-fg mb-4"
          >
            {faq.h2}
          </h2>
          <p className="text-base md:text-lg text-fg-muted leading-relaxed max-w-2xl">
            {faq.subtitle}
          </p>
        </motion.div>

        <div className="border-t border-hairline/10">
          {faq.items.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={item.question} className="border-b border-hairline/10">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="w-full flex items-center justify-between gap-4 py-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md"
                >
                  <span className="font-display font-medium text-base md:text-lg text-fg">
                    {item.question}
                  </span>
                  <ChevronDown
                    strokeWidth={1.5}
                    className={`w-4 h-4 shrink-0 text-fg-subtle transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pr-8 text-sm md:text-base text-fg-muted leading-relaxed">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="mt-10">
          <a
            href={buildWhatsAppUrl(
              'Olá! Tenho uma dúvida sobre a criação do site para o meu negócio.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 h-9 px-4 rounded-[10px] bg-surface-elevated hover:bg-surface-elevated/70 text-fg text-sm font-medium border border-hairline/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
          >
            <MessageCircle className="w-4 h-4 text-fg-muted" strokeWidth={1.5} />
            <span>Tirar dúvida no WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
