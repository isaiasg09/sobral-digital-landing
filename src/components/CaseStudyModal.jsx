import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  X,
  Monitor,
  Smartphone,
  ExternalLink,
  AlertTriangle,
  Check,
  MessageCircle,
  ArrowLeft
} from 'lucide-react';
import { buildWhatsAppUrl } from '../config';
import { useContent } from '../content/pt';

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian';
const smallSecondary = `inline-flex items-center justify-center gap-2 h-9 px-4 rounded-[10px] bg-surface-elevated hover:bg-surface-elevated/70 text-fg text-sm font-medium border border-hairline/10 shadow-inner-glint transition-colors active:scale-[0.98] cursor-pointer ${focusRing}`;
const segmentItem = (active) =>
  `inline-flex items-center gap-2 h-8 px-3 rounded-md text-sm font-medium transition-colors cursor-pointer ${focusRing} ${
    active
      ? 'bg-surface-elevated text-fg shadow-inner-glint'
      : 'text-fg-muted hover:text-fg'
  }`;

export function CaseStudyModal({ project, onClose, onSelectProject }) {
  const { portfolio } = useContent();
  const [viewportMode, setViewportMode] = useState('desktop');
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setIframeLoaded(false);
  }, [project]);

  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const customWhatsAppMessage = `Olá! Vi o projeto "${project.name}" (${project.niche}) no portfólio da Sobral Digital e quero uma estrutura desse nível para o meu negócio.`;

  return (
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: prefersReducedMotion ? 0.1 : 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-50 bg-obsidian/80 backdrop-blur-sm overflow-y-auto"
      >
        <div className="min-h-[100dvh] px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
          <div className="max-w-6xl mx-auto rounded-[20px] bg-surface border border-hairline/10 shadow-elevated-card p-5 sm:p-8">
            {/* Top bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-hairline/10">
              <div className="flex items-center gap-3">
                <button type="button" onClick={onClose} className={smallSecondary}>
                  <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
                  <span>{portfolio.caseStudyModal.backLabel}</span>
                </button>

                <div className="hidden sm:inline-flex items-center p-1 rounded-[10px] bg-obsidian border border-hairline/10">
                  {portfolio.items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectProject(item)}
                      aria-pressed={item.id === project.id}
                      className={segmentItem(item.id === project.id)}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={smallSecondary}
                >
                  <span>{portfolio.openExternalLabel}</span>
                  <ExternalLink className="w-4 h-4 text-fg-muted" strokeWidth={1.5} />
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar estudo de caso"
                  className={`${smallSecondary} w-9 px-0`}
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* Title + viewport toggle */}
            <div className="py-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-2 font-mono text-xs text-fg-subtle">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    {portfolio.liveBadge}
                  </span>
                  <span>{project.niche}</span>
                  {project.metric && (
                    <span className="text-fg-muted tabular-nums">{project.metric}</span>
                  )}
                </div>

                <h2
                  id="case-study-title"
                  className="font-display font-medium text-2xl sm:text-4xl text-fg tracking-[-0.02em] leading-[1.1]"
                >
                  {project.name}
                </h2>
                <p className="text-sm sm:text-base text-fg-muted mt-2 max-w-2xl">
                  {project.headline}
                </p>
              </div>

              <div className="inline-flex items-center p-1 rounded-[10px] bg-obsidian border border-hairline/10 self-start lg:self-auto">
                <button
                  type="button"
                  onClick={() => setViewportMode('desktop')}
                  aria-pressed={viewportMode === 'desktop'}
                  className={segmentItem(viewportMode === 'desktop')}
                >
                  <Monitor className="w-4 h-4" strokeWidth={1.5} />
                  <span>{portfolio.caseStudyModal.desktopView}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewportMode('mobile')}
                  aria-pressed={viewportMode === 'mobile'}
                  className={segmentItem(viewportMode === 'mobile')}
                >
                  <Smartphone className="w-4 h-4" strokeWidth={1.5} />
                  <span>{portfolio.caseStudyModal.mobileView}</span>
                </button>
              </div>
            </div>

            {/* Live preview */}
            <div className="rounded-2xl bg-obsidian border border-hairline/10 p-3 sm:p-4 flex flex-col items-center mb-8">
              <div className="w-full flex items-center justify-between gap-2 px-4 h-10 mb-3 rounded-[10px] bg-surface border border-hairline/10">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-fg-subtle/40" />
                  <span className="w-2.5 h-2.5 rounded-full bg-fg-subtle/40" />
                  <span className="w-2.5 h-2.5 rounded-full bg-fg-subtle/40" />
                </div>
                <span className="font-mono text-xs text-fg-muted truncate">
                  {project.url}
                </span>
                <span className="font-mono text-xs text-fg-subtle tabular-nums shrink-0">
                  {viewportMode === 'desktop' ? '1440px desktop' : '390px mobile'}
                </span>
              </div>

              <div
                className={`relative transition-[max-width,height] duration-300 rounded-[10px] overflow-hidden border border-hairline/10 bg-obsidian ${
                  viewportMode === 'mobile'
                    ? 'w-full max-w-[390px] h-[660px]'
                    : 'w-full max-w-full h-[540px] sm:h-[640px]'
                }`}
              >
                {!iframeLoaded && (
                  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-obsidian/90 p-6 text-center">
                    <span className="w-6 h-6 rounded-full border-2 border-fg-subtle border-t-transparent animate-spin mb-3" />
                    <span className="font-mono text-xs text-fg-subtle">
                      Carregando o site ao vivo ({project.name})…
                    </span>
                  </div>
                )}
                <iframe
                  src={project.url}
                  title={`Site ao vivo: ${project.name}`}
                  loading="lazy"
                  sandbox="allow-scripts allow-same-origin allow-popups"
                  onLoad={() => setIframeLoaded(true)}
                  className="w-full h-full border-0 bg-obsidian"
                />
              </div>
            </div>

            {/* Challenge vs solution */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 mb-8">
              <div className="lg:col-span-5 rounded-2xl bg-surface-elevated/40 border border-hairline/10 p-6">
                <div className="inline-flex items-center gap-2 mb-4 font-mono text-xs text-fg-subtle">
                  <AlertTriangle className="w-4 h-4 text-danger-muted" strokeWidth={1.5} />
                  <span>Diagnóstico inicial</span>
                </div>
                <h3 className="font-display font-medium text-lg text-fg mb-3">
                  {portfolio.caseStudyModal.challengeHeading}
                </h3>
                <p className="text-sm sm:text-base text-fg-muted leading-relaxed">
                  {project.challenge}
                </p>
              </div>

              <div className="lg:col-span-7 rounded-2xl bg-surface-elevated/40 border border-hairline/10 p-6">
                <div className="mb-4 font-mono text-xs text-fg-subtle">
                  Arquitetura de conversão
                </div>
                <h3 className="font-display font-medium text-lg text-fg mb-3">
                  {portfolio.caseStudyModal.solutionHeading}
                </h3>
                <p className="text-sm sm:text-base text-fg-muted leading-relaxed mb-5">
                  {project.solution}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-hairline/10">
                  {project.highlights.map((item) => (
                    <div
                      key={item}
                      className="rounded-[10px] bg-obsidian/60 p-3 border border-hairline/10 flex items-start gap-2"
                    >
                      <Check className="w-4 h-4 text-fg-muted shrink-0 mt-0.5" strokeWidth={1.5} />
                      <span className="text-sm text-fg leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="rounded-2xl bg-surface-elevated border border-hairline/10 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <span className="block text-sm text-fg-subtle mb-1">
                  Próximo passo para sua empresa
                </span>
                <h3 className="font-display font-medium text-lg sm:text-xl text-fg">
                  Gostou da estrutura do projeto {project.name}?
                </h3>
                <p className="text-sm text-fg-muted mt-1">
                  Desenvolvemos um projeto exclusivo sob medida para o seu nicho e sua cidade em até 48h.
                </p>
              </div>

              <a
                href={buildWhatsAppUrl(customWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 h-12 px-5 rounded-[10px] bg-accent hover:bg-accent-strong text-accent-ink font-medium text-[15px] shadow-inner-glint transition-colors active:scale-[0.98] shrink-0 ${focusRing}`}
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                <span>{portfolio.caseStudyModal.ctaButton}</span>
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
