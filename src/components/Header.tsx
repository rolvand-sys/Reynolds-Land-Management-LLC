import { useState } from 'react';
import { Menu, MessageSquare, Phone, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCallModal } from '../context/CallContext';
import { useCms } from '../context/CmsContext';
import { resolveAssetUrl } from '../utils/assetUrl';
import { BrandMark } from './BrandMark';

export function Header() {
  const { language, setLanguage, t } = useLanguage();
  const { openCallModal } = useCallModal();
  const { cms } = useCms();
  const biz = cms.business;
  const hasPhone = Boolean(biz.phone && biz.phone.trim().length > 0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#estimator', label: t.nav.estimator },
    { href: '#schedule', label: t.nav.schedule },
    { href: '#services', label: t.nav.services },
    { href: '#our-work', label: t.nav.ourWork },
    { href: '#faq', label: t.nav.faq },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[var(--cv-dark-surface)]/95 backdrop-blur-md border-b border-[#9BC0E8]/25 text-white shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 min-h-[82px] sm:min-h-[92px] py-2 flex items-center justify-between gap-2 sm:gap-4">
        {/* Zone 1: Brand Logo & Wordmark */}
        <a
          href="#top"
          className="flex flex-1 min-w-0 items-center gap-2.5 sm:gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cv-accent)] rounded-md xl:flex-initial"
        >
          {biz.logoUrl ? (
            <span className="inline-flex items-center justify-center bg-white rounded-lg px-2 py-1 shadow-sm shrink-0 border border-[#CFDCEB]/60">
              <img
                src={resolveAssetUrl(biz.logoUrl)}
                alt={biz.businessName}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
                className="h-9 sm:h-11 w-auto max-w-[140px] object-contain shrink-0"
              />
            </span>
          ) : (
            <BrandMark size="md" variant="dark" />
          )}
          <div className="min-w-0 hidden min-[420px]:block">
            <span className="block font-display text-base sm:text-xl tracking-wide text-white leading-tight truncate">
              {biz.shortName}
            </span>
            <span className="hidden sm:block text-[11px] font-mono text-[var(--cv-accent)] tracking-wider uppercase truncate">
              {biz.cityState} · Land Clearing &amp; Grading
            </span>
          </div>
        </a>

        {/* Zone 2: Smooth Anchor Links (Desktop >= 1280px) */}
        <nav
          aria-label="Primary"
          className="hidden xl:flex items-center gap-6 text-sm font-medium text-[#EBF2FA]/90"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[var(--cv-accent)] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[var(--cv-accent)]/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cv-accent)] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Toggle (EN | ES), Primary Call CTA & Hamburger */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <div
            role="group"
            aria-label="Language selector"
            className="inline-flex items-center bg-[var(--cv-dark-card)] border border-[#9BC0E8]/35 rounded-md p-0.5 shrink-0"
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`px-1.5 sm:px-2.5 py-1 text-[11px] sm:text-xs font-semibold rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                language === 'en'
                  ? 'bg-white text-[#002D64]'
                  : 'text-[#EBF2FA]/85 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('es')}
              aria-pressed={language === 'es'}
              className={`px-1.5 sm:px-2.5 py-1 text-[11px] sm:text-xs font-semibold rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                language === 'es'
                  ? 'bg-white text-[#002D64]'
                  : 'text-[#EBF2FA]/85 hover:text-white'
              }`}
            >
              ES
            </button>
          </div>

          {hasPhone ? (
            <a
              href={biz.phoneHref}
              onClick={(e) => {
                e.preventDefault();
                openCallModal();
              }}
              aria-label={`${t.nav.callNow}: ${biz.phone}`}
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-white font-bold text-xs sm:text-sm h-9 px-2.5 sm:px-4 rounded-md shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline font-mono tabular-nums">{biz.phone}</span>
              <span className="hidden min-[430px]:inline sm:hidden">{t.nav.callNow}</span>
            </a>
          ) : (
            <a
              href="#site-visit-form"
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-white font-bold text-xs sm:text-sm h-9 px-2.5 sm:px-4 rounded-md shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">
                {language === 'es' ? 'Cotización Gratis' : 'Free Estimate'}
              </span>
              <span className="hidden min-[430px]:inline sm:hidden">
                {language === 'es' ? 'Cotizar' : 'Quote'}
              </span>
            </a>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="xl:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-md border border-[#9BC0E8]/35 bg-white/5 text-white hover:bg-white/10 hover:border-[#9BC0E8]/70 transition-colors shrink-0 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[var(--cv-dark-surface)] border-t border-[#9BC0E8]/25 px-4 py-4 space-y-1 shadow-xl">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="block px-3 py-2.5 rounded-md text-base font-medium text-[#EBF2FA] hover:bg-white/10 hover:text-[var(--cv-accent)] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 mt-2 border-t border-white/10 sm:hidden">
            {hasPhone ? (
              <a
                href={biz.phoneHref}
                onClick={(e) => {
                  e.preventDefault();
                  setMobileMenuOpen(false);
                  openCallModal();
                }}
                className="flex items-center justify-center gap-2 w-full rounded-md bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-white font-bold py-2.5 text-sm"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span className="font-mono tabular-nums">{biz.phone}</span>
              </a>
            ) : (
              <a
                href="#site-visit-form"
                onClick={handleLinkClick}
                className="flex items-center justify-center gap-2 w-full rounded-md bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-white font-bold py-2.5 text-sm"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>{language === 'es' ? 'Solicitar Estimado Gratis' : 'Request Free Estimate'}</span>
              </a>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
