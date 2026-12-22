import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clock, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCallModal } from '../context/CallContext';
import { useCms } from '../context/CmsContext';
import { resolveAssetUrl } from '../utils/assetUrl';

interface HeroSectionProps {
  selectedServiceId?: string;
}

export function HeroSection({ selectedServiceId }: HeroSectionProps) {
  const { language, t } = useLanguage();
  const { openCallModal } = useCallModal();
  const { cms } = useCms();
  const biz = cms.business;
  const heroCopy = cms.sections.hero;
  const hasPhone = Boolean(biz.phone && biz.phone.trim().length > 0);

  const [heroImgFailed, setHeroImgFailed] = useState(false);

  useEffect(() => {
    setHeroImgFailed(false);
  }, [biz.heroImageUrl]);

  const matchedService = selectedServiceId
    ? cms.services.find((item) => item.id === selectedServiceId)
    : undefined;
  const selectedServiceTitle = matchedService
    ? language === 'es'
      ? matchedService.titleEs
      : matchedService.titleEn
    : undefined;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [acreageIndex, setAcreageIndex] = useState(1);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    phone: string;
    location: string;
    acreageIndex: number;
    serviceId?: string;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digitsOnly = phone.replace(/\D/g, '');
    if (!name.trim() || digitsOnly.length < 7 || !location.trim()) {
      setErrorMsg(t.hero.validationError);
      return;
    }
    setErrorMsg('');
    setSubmittedData({
      name: name.trim(),
      phone: phone.trim(),
      location: location.trim(),
      acreageIndex,
      serviceId: selectedServiceId,
    });
  };

  const handleReset = () => {
    setSubmittedData(null);
    setName('');
    setPhone('');
    setLocation('');
    setErrorMsg('');
  };

  return (
    <section
      id="top"
      className="relative bg-[var(--cv-dark-surface)] text-white overflow-hidden border-b border-white/10"
    >
      {/* Hero Photography Backdrop with Measured Deep-Navy Contrast Scrim */}
      <div className="absolute inset-0 pointer-events-none">
        {!heroImgFailed && biz.heroImageUrl ? (
          <img
            src={resolveAssetUrl(biz.heroImageUrl)}
            alt={biz.primaryKeyword[language]}
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="w-full h-full object-cover object-center opacity-50"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[var(--cv-dark-card)] via-[var(--cv-dark-surface)] to-[#001B3D]" />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#001B3D]/94 via-[#002D64]/84 to-[#0B3E7A]/58"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Primary Value Proposition & Trust */}
          <div className="lg:col-span-7 space-y-6">
            {/* Unboxed Metadata Line */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm font-medium text-[#DCE9F7]">
              <span className="inline-flex items-center gap-1.5 text-[var(--cv-accent)]">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                {heroCopy.licensedLabel[language]}
              </span>
              <span aria-hidden="true" className="text-[#9BC0E8]/50">
                ·
              </span>
              <span className="text-white font-semibold">{heroCopy.spanishBadge[language]}</span>
              <span aria-hidden="true" className="text-[#9BC0E8]/50">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[var(--cv-accent)] shrink-0" aria-hidden="true" />
                {biz.cityState}
              </span>
            </div>

            {/* H1 Primary Keyword */}
            <h1
              className="font-display tracking-wide text-white leading-[1.02] max-w-2xl uppercase"
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4.25rem)',
                textWrap: 'balance',
              }}
            >
              {biz.primaryKeyword[language]}
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-[#EBF2FA] leading-relaxed max-w-2xl">
              {heroCopy.subheadline[language]}
            </p>

            {/* Operating Hours */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="inline-flex items-center gap-2 text-xs sm:text-sm text-[var(--cv-accent)] font-mono tabular-nums">
                <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{biz.operatingHours[language]}</span>
              </span>
            </div>

            {/* Primary Call CTA (Restrained Red) & Secondary Outline Button */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              {hasPhone ? (
                <a
                  href={biz.phoneHref}
                  onClick={(e) => {
                    e.preventDefault();
                    openCallModal();
                  }}
                  className="inline-flex items-center gap-2.5 bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-white font-bold text-sm sm:text-base px-6 py-3 rounded-md shadow-sm transition-colors duration-150 whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {heroCopy.ctaCall[language]}
                    {!heroCopy.ctaCall[language].includes(biz.phone) && (
                      <>
                        {' '}
                        <span className="font-mono tabular-nums">{biz.phone}</span>
                      </>
                    )}
                  </span>
                </a>
              ) : (
                <a
                  href={biz.phoneHref || 'https://www.facebook.com/ReynoldsLandManagement/'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-white font-bold text-sm sm:text-base px-6 py-3 rounded-md shadow-sm transition-colors duration-150 whitespace-nowrap"
                >
                  <span>{heroCopy.ctaCall[language]}</span>
                </a>
              )}

              <a
                href="#estimator"
                className="inline-flex items-center justify-center border border-[#9BC0E8]/55 hover:border-white bg-white/5 hover:bg-white/15 text-white font-medium text-sm sm:text-base px-5 py-3 rounded-md transition-colors duration-150 whitespace-nowrap"
              >
                {t.nav.estimator}
              </a>
            </div>

            <p className="text-xs sm:text-sm text-[#C8DCF2] pt-1">
              <span className="text-white font-semibold">
                {heroCopy.serviceAreaPrefix[language]}:
              </span>{' '}
              {biz.serviceArea}
            </p>
          </div>

          {/* Right Column: Quick Site-Visit Request Form */}
          <div className="lg:col-span-5" id="site-visit-form">
            <div className="bg-[var(--cv-dark-card)]/95 border border-[#9BC0E8]/30 rounded-xl p-6 sm:p-7 shadow-xl backdrop-blur-sm">
              {submittedData ? (
                <div className="space-y-4 py-4">
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#9BC0E8]/20 text-[#A7CBEF]">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-2xl text-white">
                    {t.hero.successTitle}
                  </h2>
                  <p className="text-sm text-[#DCE9F7] leading-relaxed">
                    {t.hero.successMessage}
                  </p>
                  <div className="bg-[var(--cv-dark-surface)] border border-white/10 rounded-lg p-4 text-xs sm:text-sm space-y-1.5 text-[#EBF2FA]">
                    <div>
                      <span className="text-[#9BC0E8]">{t.hero.nameLabel}:</span>{' '}
                      <span className="font-medium text-white">{submittedData.name}</span>
                    </div>
                    <div>
                      <span className="text-[#9BC0E8]">{t.hero.phoneLabel}:</span>{' '}
                      <span className="font-mono tabular-nums text-white">{submittedData.phone}</span>
                    </div>
                    <div>
                      <span className="text-[#9BC0E8]">{t.hero.locationLabel}:</span>{' '}
                      <span className="text-white">{submittedData.location}</span>
                    </div>
                    <div>
                      <span className="text-[#9BC0E8]">{t.hero.acreageLabel}:</span>{' '}
                      <span className="text-white">
                        {t.hero.acreageOptions[submittedData.acreageIndex]}
                      </span>
                    </div>
                    {submittedData.serviceId && (
                      <div>
                        <span className="text-[#9BC0E8]">{t.hero.serviceFocusLabel}:</span>{' '}
                        <span className="text-white font-semibold">
                          {(() => {
                            const s = cms.services.find((item) => item.id === submittedData.serviceId);
                            return s ? (language === 'es' ? s.titleEs : s.titleEn) : '';
                          })()}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    {hasPhone ? (
                      <a
                        href={biz.phoneHref}
                        onClick={(e) => {
                          e.preventDefault();
                          openCallModal();
                        }}
                        className="inline-flex items-center gap-2 bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-white font-bold text-sm px-4 py-2.5 rounded-md transition-colors"
                      >
                        <Phone className="w-4 h-4" aria-hidden="true" />
                        <span className="font-mono tabular-nums">{biz.phone}</span>
                      </a>
                    ) : (
                      <a
                        href={biz.phoneHref || 'https://www.facebook.com/ReynoldsLandManagement/'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-white font-bold text-sm px-4 py-2.5 rounded-md transition-colors"
                      >
                        <span>{language === 'es' ? 'Escribir en Facebook' : 'Message on Facebook'}</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={handleReset}
                      className="text-sm font-medium text-[#DCE9F7] hover:text-white px-4 py-2.5 rounded-md border border-[#9BC0E8]/35 hover:border-white/60 transition-colors cursor-pointer"
                    >
                      {t.hero.successReset}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="space-y-1">
                    <h2 className="font-display text-2xl sm:text-[1.65rem] tracking-tight text-white leading-snug">
                      {heroCopy.formTitle[language]}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#DCE9F7] leading-relaxed">
                      {heroCopy.formSubtitle[language]}
                    </p>
                  </div>

                  {selectedServiceTitle && (
                    <div className="text-xs text-[#EBF2FA] bg-[#00204A]/70 border border-[#9BC0E8]/45 rounded-md px-3 py-2">
                      {t.hero.serviceFocusLabel}:{' '}
                      <span className="font-semibold text-white">{selectedServiceTitle}</span>
                    </div>
                  )}

                  <div className="space-y-3.5">
                    <div>
                      <label
                        htmlFor="lead-name"
                        className="block text-xs font-semibold text-[#EBF2FA] mb-1.5"
                      >
                        {t.hero.nameLabel}
                      </label>
                      <input
                        id="lead-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.hero.namePlaceholder}
                        className="w-full bg-[#00204A] border border-[#9BC0E8]/30 focus:border-[#9BC0E8] focus:outline-none rounded-md px-3.5 py-2.5 text-sm text-white placeholder:text-[#9BC0E8]/55"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="lead-phone"
                        className="block text-xs font-semibold text-[#EBF2FA] mb-1.5"
                      >
                        {t.hero.phoneLabel}
                      </label>
                      <input
                        id="lead-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.hero.phonePlaceholder}
                        className="w-full bg-[#00204A] border border-[#9BC0E8]/30 focus:border-[#9BC0E8] focus:outline-none rounded-md px-3.5 py-2.5 text-sm text-white font-mono placeholder:text-[#9BC0E8]/55"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="lead-location"
                        className="block text-xs font-semibold text-[#EBF2FA] mb-1.5"
                      >
                        {t.hero.locationLabel}
                      </label>
                      <input
                        id="lead-location"
                        type="text"
                        required
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder={
                          biz.serviceCities.length > 0
                            ? `${language === 'es' ? 'Ej.' : 'e.g.'} ${biz.serviceCities.slice(0, 3).join(', ')}`
                            : t.hero.locationPlaceholder
                        }
                        className="w-full bg-[#00204A] border border-[#9BC0E8]/30 focus:border-[#9BC0E8] focus:outline-none rounded-md px-3.5 py-2.5 text-sm text-white placeholder:text-[#9BC0E8]/55"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="lead-acreage"
                        className="block text-xs font-semibold text-[#EBF2FA] mb-1.5"
                      >
                        {t.hero.acreageLabel}
                      </label>
                      <select
                        id="lead-acreage"
                        value={acreageIndex}
                        onChange={(e) => setAcreageIndex(Number(e.target.value))}
                        className="w-full bg-[#00204A] border border-[#9BC0E8]/30 focus:border-[#9BC0E8] focus:outline-none rounded-md px-3.5 py-2.5 text-sm text-white"
                      >
                        {t.hero.acreageOptions.map((opt, idx) => (
                          <option key={opt} value={idx} className="bg-[#00204A] text-white">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-xs text-[#FCA5A5] font-medium">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-white font-bold text-sm sm:text-base py-3 px-4 rounded-md shadow-sm transition-colors duration-150 cursor-pointer"
                  >
                    {t.hero.submitButton}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
