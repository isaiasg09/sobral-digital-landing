import React from 'react';
import {
  ExternalLink,
  MessageCircle,
  Globe,
  Instagram,
  Linkedin,
  Github
} from 'lucide-react';
import { buildWhatsAppUrl } from '../config';
import { useContent, getActiveSocialLinks } from '../content/pt';
import { InteractiveLogo } from './InteractiveLogo';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent';

export function Footer({ onNavigateView }) {
  const { brand, nav, portfolio, footer } = useContent();
  const activeSocials = getActiveSocialLinks();
  const currentYear = new Date().getFullYear();

  const resolveSocialIcon = (platformName) => {
    const key = String(platformName).toLowerCase();
    if (key.includes('insta')) return Instagram;
    if (key.includes('linked')) return Linkedin;
    if (key.includes('git')) return Github;
    return Globe;
  };

  return (
    <footer
      aria-labelledby="footer-heading"
      className="relative bg-obsidian pt-16 pb-28 sm:pb-24 border-t border-hairline/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="footer-heading" className="sr-only">
          {footer.h2}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-hairline/10">
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() => onNavigateView && onNavigateView('home')}
              className={`inline-flex items-center gap-3 text-left rounded-[10px] cursor-pointer ${FOCUS}`}
            >
              <InteractiveLogo size={42} interactive={true} />
              <div>
                <span className="block font-display font-medium text-lg text-fg leading-none">
                  {brand.name}
                </span>
                <span className="block font-mono text-xs text-fg-subtle mt-1">
                  {brand.tagline}
                </span>
              </div>
            </button>

            <p className="mt-4 text-sm text-fg-muted leading-relaxed max-w-sm">
              {footer.contactDescription}
            </p>

            {/* Render social icons ONLY when SOCIAL_LINKS values exist */}
            {activeSocials.length > 0 && (
              <div className="flex items-center gap-3 mt-6">
                {activeSocials.map(({ platform, url }) => {
                  const IconComp = resolveSocialIcon(platform);
                  return (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={platform}
                      className={`w-9 h-9 rounded-[10px] bg-surface-elevated border border-hairline/10 flex items-center justify-center text-fg-muted hover:text-fg transition-colors ${FOCUS}`}
                    >
                      <IconComp className="w-4 h-4" strokeWidth={1.5} />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-sm font-medium text-fg mb-4">
              {footer.portfolioTitle}
            </h3>
            <ul className="space-y-3">
              {portfolio.items.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-between gap-2 text-sm text-fg-muted hover:text-fg transition-colors rounded-md ${FOCUS}`}
                  >
                    <span>
                      <span>{item.name}</span>{' '}
                      <span className="text-xs text-fg-subtle">
                        ({item.niche})
                      </span>
                    </span>
                    <ExternalLink className="w-4 h-4 text-fg-subtle shrink-0" strokeWidth={1.5} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-medium text-fg mb-4">
              {footer.navigationTitle}
            </h3>
            <ul className="space-y-3 mb-6">
              {nav.views.map((view) => (
                <li key={view.id}>
                  <button
                    type="button"
                    onClick={() => onNavigateView && onNavigateView(view.id)}
                    className={`text-sm text-fg-muted hover:text-fg transition-colors rounded-md cursor-pointer ${FOCUS}`}
                  >
                    {view.label}
                  </button>
                </li>
              ))}
            </ul>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 h-9 px-4 rounded-[10px] bg-surface-elevated hover:bg-surface-elevated/70 text-fg text-sm font-medium border border-hairline/10 transition-colors ${FOCUS}`}
            >
              <MessageCircle className="w-4 h-4 text-fg-muted" strokeWidth={1.5} />
              <span>{footer.contactButton}</span>
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-fg-subtle">
          <p>
            &copy; {currentYear} {brand.fullTitle}. {footer.rightsReserved}
          </p>
          <nav aria-label="Links legais" className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href="/privacidade.html"
              className={`hover:text-fg transition-colors rounded-md ${FOCUS}`}
            >
              Política de privacidade
            </a>
            <a
              href="/termos-de-servico.html"
              className={`hover:text-fg transition-colors rounded-md ${FOCUS}`}
            >
              Termos de serviço
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
