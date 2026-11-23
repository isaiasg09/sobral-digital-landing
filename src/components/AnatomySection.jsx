import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Search, MessageCircle, Check, ArrowRight, Star, MapPin, ChevronDown } from 'lucide-react';
import { buildWhatsAppUrl } from '../config';
import { useContent } from '../content/pt';

const EASE = [0.22, 1, 0.36, 1];

const primaryBtn =
  'inline-flex items-center justify-center gap-2 h-12 px-5 rounded-[10px] bg-accent hover:bg-accent-strong text-accent-ink font-medium text-[15px] shadow-inner-glint transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian';

const ctaMessage =
  'Olá! Vi a Anatomia de um Site que Vende Sozinho e quero aplicar isso no meu negócio.';

export function AnatomySection() {
  const { anatomy } = useContent();
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const activeStep = anatomy.steps[activeIndex] || anatomy.steps[0];
  const selectedIndex = activeIndex === -1 ? 0 : activeIndex;

  return (
    <section
      id="anatomia"
      aria-labelledby="anatomy-heading"
      className="relative py-20 md:py-28 border-b border-hairline/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4, ease: EASE }}
          className="max-w-3xl mb-12 md:mb-16"
        >
          <span className="block text-sm text-fg-subtle mb-3">{anatomy.eyebrow}</span>
          <h2
            id="anatomy-heading"
            className="font-display font-medium text-3xl md:text-4xl lg:text-[2.75rem] leading-[1.1] tracking-[-0.02em] text-fg mb-4"
          >
            {anatomy.h2}
          </h2>
          <p className="text-base md:text-lg text-fg-muted leading-relaxed max-w-2xl">
            {anatomy.subtitle}
          </p>
        </motion.div>

        {/* MOBILE & TABLET (< lg): inline accordion */}
        <div className="lg:hidden flex flex-col gap-3">
          {anatomy.steps.map((step, index) => {
            const isOpen = index === activeIndex;

            return (
              <div
                key={`mob-anat-${step.id}`}
                className={`rounded-2xl border border-hairline/10 transition-colors duration-200 overflow-hidden ${
                  isOpen ? 'bg-surface-elevated' : 'bg-surface'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setActiveIndex(isOpen ? -1 : index)}
                  className="w-full text-left p-5 flex items-center justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent rounded-2xl"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-sm text-fg-subtle tabular-nums shrink-0">
                      {step.stepNumber}
                    </span>
                    <div>
                      <p className="font-medium text-base text-fg">{step.shortLabel}</p>
                      <span className="font-mono text-xs text-fg-subtle">{step.timeTag}</span>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-fg-muted shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    strokeWidth={1.5}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-4 border-t border-hairline/10 space-y-3">
                        <p className="text-sm font-medium text-fg leading-snug">{step.headline}</p>
                        <p className="text-sm text-fg-muted leading-relaxed">{step.description}</p>

                        <ul className="space-y-2">
                          {step.bulletPoints.map((point) => (
                            <li key={point} className="flex items-start gap-2 text-sm text-fg-muted">
                              <Check className="w-4 h-4 text-fg-subtle shrink-0 mt-0.5" strokeWidth={1.5} />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="rounded-[10px] bg-obsidian border border-hairline/10 px-3 py-2 flex items-center justify-between gap-2">
                          <span className="text-xs text-fg-muted">{step.visualStats.detail}</span>
                          <span className="font-mono text-xs text-fg tabular-nums shrink-0">
                            {step.visualStats.metric}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          <div className="mt-3">
            <a
              href={buildWhatsAppUrl(ctaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full ${primaryBtn}`}
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
              <span>Quero isso no meu negócio</span>
            </a>
          </div>
        </div>

        {/* DESKTOP (lg+): tabs + two-column stage */}
        <div className="hidden lg:block">
          <div
            role="tablist"
            aria-label="Etapas da anatomia de um site que vende sozinho"
            className="grid grid-cols-4 gap-3 mb-6"
          >
            {anatomy.steps.map((step, index) => {
              const isSelected = index === selectedIndex;

              return (
                <button
                  key={step.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(index)}
                  className={`group text-left rounded-2xl p-5 border border-hairline/10 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    isSelected ? 'bg-surface-elevated' : 'bg-surface hover:bg-surface-elevated/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`font-mono text-sm tabular-nums ${
                        isSelected ? 'text-fg' : 'text-fg-subtle'
                      }`}
                    >
                      {step.stepNumber}
                    </span>
                    <span className="font-mono text-xs text-fg-subtle">{step.timeTag}</span>
                  </div>
                  <p
                    className={`font-medium text-sm ${
                      isSelected ? 'text-fg' : 'text-fg-muted group-hover:text-fg'
                    }`}
                  >
                    {step.shortLabel}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="rounded-[20px] bg-surface border border-hairline/10 p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.id}
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: EASE }}
                className="grid grid-cols-12 gap-10 items-center"
              >
                {/* Left: copy */}
                <div className="col-span-6">
                  <p className="font-mono text-xs text-fg-subtle mb-4 tabular-nums">
                    Etapa {activeStep.stepNumber} · {activeStep.timeTag}
                  </p>

                  <h3 className="font-display font-medium text-2xl leading-snug tracking-[-0.01em] text-fg mb-3">
                    {activeStep.title}
                  </h3>

                  <p className="text-base font-medium text-fg mb-4 leading-relaxed">
                    {activeStep.headline}
                  </p>

                  <p className="text-base text-fg-muted leading-relaxed mb-6">
                    {activeStep.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {activeStep.bulletPoints.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-sm text-fg-muted">
                        <Check className="w-4 h-4 text-fg-subtle shrink-0 mt-0.5" strokeWidth={1.5} />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {selectedIndex < anatomy.steps.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setActiveIndex((prev) => (prev === -1 ? 1 : prev + 1))}
                      className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-[10px] bg-surface-elevated hover:bg-surface-elevated/70 text-fg border border-hairline/10 font-medium text-[15px] shadow-inner-glint transition-colors active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
                    >
                      <span>
                        Próxima etapa{' '}
                        <span className="font-mono text-sm text-fg-subtle tabular-nums">
                          {selectedIndex + 2}/{anatomy.steps.length}
                        </span>
                      </span>
                      <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                  ) : (
                    <a
                      href={buildWhatsAppUrl(ctaMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={primaryBtn}
                    >
                      <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                      <span>Quero isso no meu negócio</span>
                    </a>
                  )}
                </div>

                {/* Right: journey mockup */}
                <div className="col-span-6">
                  <div className="rounded-2xl bg-obsidian border border-hairline/10 p-6">
                    <div className="flex items-center justify-between pb-3 mb-5 border-b border-hairline/10">
                      <span className="font-mono text-xs text-fg-subtle">
                        Jornada do seu cliente
                      </span>
                      <span className="font-mono text-xs text-fg tabular-nums">
                        {activeStep.visualStats.metric}
                      </span>
                    </div>

                    {activeIndex <= 0 && (
                      <div className="space-y-3">
                        <div className="rounded-[10px] bg-surface-elevated px-4 h-12 border border-hairline/10 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Search className="w-4 h-4 text-fg-subtle" strokeWidth={1.5} />
                            <span className="text-sm text-fg">
                              &ldquo;melhor serviço perto de mim&rdquo;
                            </span>
                          </div>
                          <span className="font-mono text-xs text-fg-subtle">Google</span>
                        </div>

                        <div className="rounded-xl bg-surface p-4 border border-hairline/10">
                          <div className="flex items-center justify-between mb-2">
                            <span className="inline-flex items-center gap-2 font-medium text-sm text-fg">
                              <MapPin className="w-4 h-4 text-fg-subtle" strokeWidth={1.5} />
                              Sua empresa
                            </span>
                            <span className="font-mono text-xs text-fg-muted tabular-nums">
                              5,0 ★
                            </span>
                          </div>
                          <p className="text-xs text-fg-muted mb-3 leading-relaxed">
                            Atendimento imediato e agendamento direto pelo WhatsApp.
                          </p>
                          <span className="inline-flex items-center gap-2 font-mono text-xs text-fg-muted">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
                            Clique recebido
                          </span>
                        </div>
                      </div>
                    )}

                    {activeIndex === 1 && (
                      <div className="rounded-xl bg-surface p-5 border border-hairline/10">
                        <span className="font-mono text-xs text-fg-subtle block mb-2">
                          Primeiros 3 segundos
                        </span>
                        <p className="font-medium text-lg text-fg mb-2">
                          Uma marca que parece de confiança
                        </p>
                        <p className="text-xs text-fg-muted leading-relaxed mb-4">
                          O visitante percebe na hora que sua empresa entrega qualidade.
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="rounded-lg bg-obsidian p-3 border border-hairline/10">
                            <span className="block font-mono text-xs text-fg-subtle mb-1">
                              Preço percebido
                            </span>
                            <span className="font-medium text-sm text-fg">Justifica seu valor</span>
                          </div>
                          <div className="rounded-lg bg-obsidian p-3 border border-hairline/10">
                            <span className="block font-mono text-xs text-fg-subtle mb-1">
                              Tempo na tela
                            </span>
                            <span className="font-medium text-sm text-fg">Leitura fluida</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeIndex === 2 && (
                      <div className="rounded-xl bg-surface p-5 border border-hairline/10">
                        <div className="flex items-center gap-1 text-fg-muted mb-3">
                          {[0, 1, 2, 3, 4].map((i) => (
                            <Star key={i} className="w-4 h-4 fill-current" strokeWidth={1.5} />
                          ))}
                          <span className="ml-2 text-sm text-fg">Avaliações reais</span>
                        </div>
                        <p className="text-xs text-fg-muted leading-relaxed mb-3">
                          Mostramos seus melhores serviços, fotos reais e a estrutura de atendimento para o cliente chamar sem dúvidas.
                        </p>
                        <div className="flex flex-wrap gap-2">
                          <span className="rounded-md px-2 py-1 bg-obsidian text-xs text-fg-muted border border-hairline/10">
                            Diferenciais claros
                          </span>
                          <span className="rounded-md px-2 py-1 bg-obsidian text-xs text-fg-muted border border-hairline/10">
                            Horários e endereço
                          </span>
                        </div>
                      </div>
                    )}

                    {activeIndex === 3 && (
                      <div>
                        <div className="flex items-center gap-2 mb-4">
                          <MessageCircle className="w-4 h-4 text-fg-subtle" strokeWidth={1.5} />
                          <span className="text-sm text-fg">WhatsApp do seu negócio</span>
                          <span className="ml-auto font-mono text-xs text-fg-subtle">agora</span>
                        </div>
                        {/* Signature: incoming lead message */}
                        <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-surface-elevated border border-hairline/10 px-4 py-3">
                          <p className="text-sm text-fg leading-relaxed">
                            Olá! Vi o site e os detalhes do serviço. Tem horário disponível esta semana?
                          </p>
                          <span className="mt-1 flex justify-end items-center gap-1 font-mono text-xs text-fg-subtle tabular-nums">
                            14:32 <span className="text-accent">✓✓</span>
                          </span>
                        </div>
                        <p className="mt-4 text-xs text-fg-muted leading-relaxed">
                          O cliente chega já convencido, sem você explicar tudo do zero.
                        </p>
                      </div>
                    )}

                    <div className="mt-5 pt-4 border-t border-hairline/10 flex items-center justify-between">
                      <span className="text-xs text-fg-subtle">{activeStep.visualStats.detail}</span>
                      <div className="flex items-center gap-2">
                        {anatomy.steps.map((s, idx) => (
                          <button
                            key={s.id}
                            type="button"
                            aria-label={`Ir para etapa ${idx + 1}`}
                            onClick={() => setActiveIndex(idx)}
                            className={`w-2 h-2 rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                              idx === selectedIndex ? 'bg-fg' : 'bg-fg/20 hover:bg-fg/40'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
