import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  BadgePercent,
  Calculator,
  CalendarDays,
  Check,
  CheckCircle2,
  Disc,
  Info,
  MessageSquare,
  Minus,
  Phone,
  Plus,
  Shovel,
  Sprout,
  TreePine,
  Trees,
  Truck,
  Wrench,
} from 'lucide-react';
import { formatUsd } from '../data/pricingConfig';
import {
  calculateCustomAcreageEstimate,
  interpolateClearingRangeForAcres,
} from '../data/defaultCms';
import { useLanguage } from '../context/LanguageContext';
import { useCallModal } from '../context/CallContext';
import { useCms } from '../context/CmsContext';
import type { CmsAddonIcon, CmsDensityIcon } from '../types/cms';

interface LockedEstimateSummary {
  name: string;
  phone: string;
  address: string;
  timelineIndex: number;
  lotLabel: string;
  densityLabel: string;
  addonLabels: string[];
  totalMin: number;
  totalMax: number;
  hasBulkDiscount: boolean;
}

const densityIconMap: Record<CmsDensityIcon, React.ComponentType<{ className?: string }>> = {
  sprout: Sprout,
  trees: Trees,
  treepine: TreePine,
};

const addonIconMap: Record<CmsAddonIcon, React.ComponentType<{ className?: string }>> = {
  disc: Disc,
  truck: Truck,
  shovel: Shovel,
  wrench: Wrench,
};

function parseDecimalAcres(raw: string): number | null {
  const normalized = raw.replace(',', '.').trim();
  if (!normalized) return null;
  const val = Number(normalized);
  if (!Number.isFinite(val) || val <= 0) return null;
  return Math.min(500, Math.max(0.05, val));
}

function formatAcresDisplay(acres: number): string {
  const rounded = Math.round(acres * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toString();
}

export function LotEstimator() {
  const { language, t } = useLanguage();
  const { openCallModal } = useCallModal();
  const { cms } = useCms();
  const pricing = cms.pricing;
  const biz = cms.business;
  const sec = cms.sections.estimator;

  const [acresInput, setAcresInput] = useState<string>('1');
  const [densityId, setDensityId] = useState<string>(
    pricing.densities[1]?.id ?? pricing.densities[0]?.id ?? 'medium'
  );
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [timelineIndex, setTimelineIndex] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');
  const [lockedSummary, setLockedSummary] = useState<LockedEstimateSummary | null>(null);

  useEffect(() => {
    if (pricing.densities.length > 0 && !pricing.densities.some((d) => d.id === densityId)) {
      setDensityId(pricing.densities[0].id);
    }
    setSelectedAddons((prev) =>
      prev.filter((id) => pricing.addons.some((addon) => addon.id === id))
    );
  }, [pricing, densityId]);

  const parsedAcres = useMemo(() => parseDecimalAcres(acresInput), [acresInput]);
  const effectiveAcres = parsedAcres ?? 1;
  const isInvalidInput = acresInput.trim().length > 0 && parsedAcres === null;

  const activeDensity = useMemo(
    () => pricing.densities.find((d) => d.id === densityId) ?? pricing.densities[0],
    [pricing.densities, densityId]
  );

  const estimate = useMemo(
    () => calculateCustomAcreageEstimate(pricing, effectiveAcres, densityId, selectedAddons),
    [pricing, effectiveAcres, densityId, selectedAddons]
  );

  const discountPct = Math.round(pricing.bulkDiscountRate * 100);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleStepAcres = (delta: number) => {
    const next = Math.min(500, Math.max(0.25, Math.round((effectiveAcres + delta) * 100) / 100));
    setAcresInput(formatAcresDisplay(next));
  };

  const activeLotLabel = useMemo(() => {
    const formatted = formatAcresDisplay(effectiveAcres);
    const unit =
      Math.abs(effectiveAcres - 1) < 0.001
        ? t.estimator.acresUnitSingular
        : t.estimator.acresUnitPlural;
    return `${formatted} ${unit}`;
  }, [effectiveAcres, t.estimator.acresUnitPlural, t.estimator.acresUnitSingular]);

  const getDensityPreviewLabel = (densityItem: typeof pricing.densities[number]): string => {
    const [min, max] = interpolateClearingRangeForAcres(pricing, densityItem, effectiveAcres);
    return `${formatUsd(min)} – ${formatUsd(max)}`;
  };

  const activeDensityLabel = activeDensity
    ? language === 'es'
      ? activeDensity.labelEs
      : activeDensity.labelEn
    : densityId;

  const openVirtualAssistant = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('clearview:open-assistant'));
    }
  };

  const handleLockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digitsOnly = phone.replace(/\D/g, '');
    if (!name.trim() || digitsOnly.length < 7 || !address.trim()) {
      setErrorMsg(t.estimator.validationError);
      return;
    }
    setErrorMsg('');
    const addonLabels = selectedAddons
      .map((id) => {
        const item = pricing.addons.find((a) => a.id === id);
        return item ? (language === 'es' ? item.labelEs : item.labelEn) : '';
      })
      .filter(Boolean);

    setLockedSummary({
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      timelineIndex,
      lotLabel: activeLotLabel,
      densityLabel: activeDensityLabel,
      addonLabels,
      totalMin: estimate.totalMin,
      totalMax: estimate.totalMax,
      hasBulkDiscount: estimate.hasBulkDiscount,
    });
  };

  return (
    <section id="estimator" className="bg-[#F2F6FB] py-16 sm:py-22 border-b border-[#CFDCEB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="max-w-2xl space-y-3">
          <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[var(--cv-primary-ink)]">
            <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{sec.kicker[language]}</span>
          </p>
          <h2
            className="font-display text-4xl sm:text-6xl tracking-wide leading-[1.02] text-[#002D64]"
            style={{ textWrap: 'balance' }}
          >
            {sec.title[language]}
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
            {sec.subtitle[language]}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: 3-Step Configuration */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            {/* Mobile Sticky Live Estimate Board */}
            <div className="lg:hidden sticky top-[68px] z-30">
              <div className="bg-[var(--cv-dark-surface)]/95 backdrop-blur-md text-white border border-[var(--cv-light-green)]/45 rounded-xl px-3.5 py-2.5 shadow-xl flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-300 truncate">
                    {t.estimator.outputTitle}
                  </p>
                  <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--cv-accent)] tabular-nums leading-tight">
                    {formatUsd(estimate.totalMin)} – {formatUsd(estimate.totalMax)}
                  </p>
                  <p className="text-[11px] text-neutral-300 truncate mt-0.5">
                    {activeLotLabel} · {activeDensityLabel}
                    {selectedAddons.length > 0
                      ? ` · +${selectedAddons.length} ${t.estimator.mobileAddonsShort}`
                      : ''}
                    {estimate.hasBulkDiscount ? ` · -${discountPct}%` : ''}
                  </p>
                </div>

                <a
                  href="#estimator-summary"
                  className="inline-flex items-center gap-1.5 bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-[#FFFFFF] font-bold text-xs px-3 py-2 rounded-md transition-colors shrink-0 whitespace-nowrap"
                >
                  <span>{t.estimator.mobileJumpToSummary}</span>
                  <ArrowDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Step 1: Custom User Acreage Input + Compact Selector */}
            <div className="bg-white border border-[#CFDCEB] rounded-xl p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl sm:text-2xl text-[#002D64]">
                  {t.estimator.step1Title}
                </h3>
                {estimate.hasBulkDiscount && (
                  <span className="inline-flex items-center gap-1.5 bg-[#E6EEF7] text-[#002D64] border border-[#9BC0E8] text-xs font-bold px-2.5 py-1 rounded">
                    <BadgePercent className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{sec.bulkDiscountBadge[language]}</span>
                  </span>
                )}
              </div>

              <div className="bg-[#F2F6FB] border border-[#CFDCEB] rounded-xl p-4 sm:p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <label
                      htmlFor="custom-acres-input"
                      className="block text-xs sm:text-sm font-semibold text-[#002D64]"
                    >
                      {t.estimator.customAcreageLabel}
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleStepAcres(-0.25)}
                        aria-label={language === 'es' ? 'Restar 0.25 acres' : 'Decrease by 0.25 acres'}
                        className="w-11 h-12 rounded-lg bg-white border border-[#CFDCEB] hover:border-[#002D64] text-[#002D64] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                      >
                        <Minus className="w-4 h-4" aria-hidden="true" />
                      </button>

                      <div className="relative flex-1 min-w-[130px] max-w-[230px]">
                        <input
                          id="custom-acres-input"
                          type="number"
                          inputMode="decimal"
                          step="0.01"
                          min="0.1"
                          max="500"
                          value={acresInput}
                          onChange={(e) => setAcresInput(e.target.value)}
                          onBlur={() => {
                            if (parsedAcres === null) setAcresInput('1');
                          }}
                          placeholder={t.estimator.customAcreagePlaceholder}
                          className="w-full h-12 bg-white border border-[#CFDCEB] focus:border-[#002D64] focus:outline-none rounded-lg pl-4 pr-16 font-display text-2xl sm:text-3xl text-[#002D64] tabular-nums"
                        />
                        <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-neutral-500">
                          {Math.abs(effectiveAcres - 1) < 0.001
                            ? t.estimator.acresUnitSingular
                            : t.estimator.acresUnitPlural}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleStepAcres(0.25)}
                        aria-label={language === 'es' ? 'Sumar 0.25 acres' : 'Increase by 0.25 acres'}
                        className="w-11 h-12 rounded-lg bg-white border border-[#CFDCEB] hover:border-[#002D64] text-[#002D64] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                      >
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Compact Numeric Readout Pill-free */}
                  <div className="sm:text-right shrink-0">
                    <p className="text-[11px] font-medium text-neutral-500">
                      {t.estimator.summaryAcreage}
                    </p>
                    <p className="font-display text-2xl text-[var(--cv-primary-ink)] tabular-nums leading-tight">
                      {activeLotLabel}
                    </p>
                  </div>
                </div>

                {/* Smooth Quick Slider */}
                <div className="space-y-1.5 pt-1">
                  <input
                    type="range"
                    min="0.25"
                    max="10"
                    step="0.05"
                    value={Math.min(10, Math.max(0.25, effectiveAcres))}
                    onChange={(e) => setAcresInput(formatAcresDisplay(Number(e.target.value)))}
                    aria-label={t.estimator.customAcreageLabel}
                    className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-[#CFDCEB] accent-[#002D64]"
                  />
                  <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500 tabular-nums">
                    <span>0.25</span>
                    <span>1</span>
                    <span>2.5</span>
                    <span>5</span>
                    <span>7.5</span>
                    <span>10+ ac</span>
                  </div>
                </div>

                {isInvalidInput && (
                  <p className="text-xs font-medium text-red-700">
                    {language === 'es'
                      ? 'Ingresa un número válido mayor a 0 (ej. 2.13).'
                      : 'Please enter a valid number greater than 0 (e.g. 2.13).'}
                  </p>
                )}

                {/* Compact Quick-Preset Selector Bar */}
                <div className="pt-2 border-t border-[#CFDCEB] flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-neutral-600 mr-1 whitespace-nowrap">
                    {t.estimator.quickPresetsLabel}:
                  </span>
                  {pricing.lotSizes.map((lot) => {
                    const isPresetActive = Math.abs(effectiveAcres - lot.acres) < 0.001;
                    const label = language === 'es' ? lot.labelEs : lot.labelEn;

                    return (
                      <button
                        key={lot.id}
                        type="button"
                        onClick={() => setAcresInput(formatAcresDisplay(lot.acres))}
                        aria-pressed={isPresetActive}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002D64] ${
                          isPresetActive
                            ? 'bg-[#002D64] border-[#002D64] text-[#FFFFFF]'
                            : 'bg-white border-[#CFDCEB] text-[#002D64] hover:border-[#002D64]/50'
                        }`}
                      >
                        <span>{label}</span>
                        {isPresetActive && (
                          <Check className="w-3.5 h-3.5 text-[#FFFFFF] shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>

                <p className="text-xs text-neutral-600 leading-relaxed">
                  {t.estimator.customAcreageHint}
                </p>
              </div>
            </div>

            {/* Step 2: Vegetation Density */}
            <div className="bg-white border border-[#CFDCEB] rounded-xl p-5 sm:p-6 space-y-4">
              <h3 className="font-display text-xl sm:text-2xl text-[#002D64]">
                {t.estimator.step2Title}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {pricing.densities.map((den) => {
                  const isSelected = densityId === den.id;
                  const label = language === 'es' ? den.labelEs : den.labelEn;
                  const description = language === 'es' ? den.descriptionEs : den.descriptionEn;
                  const Icon = densityIconMap[den.icon] ?? Trees;

                  return (
                    <button
                      key={den.id}
                      type="button"
                      onClick={() => setDensityId(den.id)}
                      aria-pressed={isSelected}
                      className={`flex flex-col justify-between text-left p-4 rounded-lg border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002D64] ${
                        isSelected
                          ? 'bg-[#002D64] border-[#002D64] text-[#FFFFFF]'
                          : 'bg-[#F2F6FB] border-[#CFDCEB] text-[#002D64] hover:border-[#002D64]/45'
                      }`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`w-8 h-8 rounded-md flex items-center justify-center ${
                              isSelected
                                ? 'bg-white/15 text-[var(--cv-accent)]'
                                : 'bg-white border border-[#CFDCEB] text-[var(--cv-primary-ink)]'
                            }`}
                          >
                            <Icon className="w-4 h-4" aria-hidden="true" />
                          </span>
                          {isSelected && (
                            <Check className="w-4 h-4 text-[var(--cv-accent)] shrink-0" aria-hidden="true" />
                          )}
                        </div>

                        <div>
                          <p className="font-display text-xl leading-tight">{label}</p>
                          <p
                            className={`text-xs mt-1 leading-relaxed ${
                              isSelected ? 'text-[#CFDCEB]' : 'text-neutral-600'
                            }`}
                          >
                            {description}
                          </p>
                        </div>
                      </div>

                      <p
                        className={`font-mono text-xs font-semibold tabular-nums pt-3 mt-3 border-t ${
                          isSelected
                            ? 'border-white/15 text-[var(--cv-accent)]'
                            : 'border-[#CFDCEB] text-[#002D64]'
                        }`}
                      >
                        {getDensityPreviewLabel(den)}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Optional Add-Ons */}
            {pricing.addons.length > 0 && (
              <div className="bg-white border border-[#CFDCEB] rounded-xl p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl sm:text-2xl text-[#002D64]">
                    {t.estimator.step3Title}
                  </h3>
                  <span className="text-xs font-medium text-neutral-500">
                    {t.estimator.step3Optional}
                  </span>
                </div>

                <div className="space-y-3">
                  {pricing.addons.map((addon) => {
                    const isChecked = selectedAddons.includes(addon.id);
                    const label = language === 'es' ? addon.labelEs : addon.labelEn;
                    const description = language === 'es' ? addon.descriptionEs : addon.descriptionEn;
                    const Icon = addonIconMap[addon.icon] ?? Wrench;

                    return (
                      <button
                        key={addon.id}
                        type="button"
                        role="switch"
                        aria-checked={isChecked}
                        onClick={() => toggleAddon(addon.id)}
                        className={`w-full flex items-center justify-between gap-4 p-4 rounded-lg border text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002D64] ${
                          isChecked
                            ? 'bg-[#E6EEF7] border-[#002D64] text-[#002D64]'
                            : 'bg-[#F2F6FB] border-[#CFDCEB] text-[#002D64] hover:border-[#002D64]/45'
                        }`}
                      >
                        <div className="flex items-start gap-3.5 min-w-0">
                          <span
                            className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                              isChecked
                                ? 'bg-[#002D64] border-[#002D64] text-white'
                                : 'bg-white border-neutral-300 text-transparent'
                            }`}
                            aria-hidden="true"
                          >
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </span>

                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <Icon
                                className={`w-4 h-4 shrink-0 ${
                                  isChecked ? 'text-[#002D64]' : 'text-[var(--cv-primary-ink)]'
                                }`}
                                aria-hidden="true"
                              />
                              <span className="text-sm sm:text-base font-semibold">{label}</span>
                            </div>
                            <p
                              className={`text-xs mt-0.5 ${
                                isChecked ? 'text-[#1F4E82]' : 'text-neutral-600'
                              }`}
                            >
                              {description}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`font-mono text-sm font-bold tabular-nums shrink-0 ${
                            isChecked ? 'text-[#002D64]' : 'text-[#002D64]'
                          }`}
                        >
                          +{formatUsd(addon.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Calculated Estimate & Lock-In Lead Capture */}
          <div id="estimator-summary" className="lg:col-span-5 lg:sticky lg:top-24 scroll-mt-20">
            <div className="bg-[var(--cv-dark-surface)] border border-[var(--cv-dark-surface)] rounded-xl overflow-hidden text-white shadow-xl">
              {/* Estimate Readout Header */}
              <div className="p-6 sm:p-7 border-b border-white/10 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold tracking-wide text-neutral-300">
                    {t.estimator.outputTitle}
                  </p>
                  <span className="text-[11px] font-mono text-neutral-400 tabular-nums">
                    {language === 'es'
                      ? `Tarifa mínima de movilización: ${formatUsd(pricing.minimumMobilizationFee)}`
                      : `Minimum mobilization fee: ${formatUsd(pricing.minimumMobilizationFee)}`}
                  </span>
                </div>

                <div className="space-y-1">
                  <p className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[var(--cv-accent)] tabular-nums leading-none">
                    {formatUsd(estimate.totalMin)} – {formatUsd(estimate.totalMax)}
                  </p>
                  {estimate.hasBulkDiscount && (
                    <p className="text-xs font-medium text-[var(--cv-light-green)] pt-1">
                      {language === 'es'
                        ? `${activeLotLabel} · ${discountPct}% de descuento por volumen aplicado`
                        : `${activeLotLabel} · ${discountPct}% bulk volume discount applied`}
                    </p>
                  )}
                </div>

                {/* Line-Item Math Breakdown */}
                <div className="pt-3 border-t border-white/10 space-y-2 text-xs sm:text-sm">
                  <div className="flex items-center justify-between gap-3 text-neutral-300">
                    <span>
                      {t.estimator.baseClearingLabel} ({activeLotLabel} · {activeDensityLabel})
                    </span>
                    <span className="font-mono tabular-nums text-white shrink-0">
                      {formatUsd(estimate.baseMin)} – {formatUsd(estimate.baseMax)}
                    </span>
                  </div>

                  {estimate.hasBulkDiscount && (
                    <div className="flex items-center justify-between gap-3 text-[var(--cv-accent)]">
                      <span>
                        {language === 'es'
                          ? `${discountPct}% Descuento por Volumen`
                          : `${discountPct}% Bulk Acreage Discount`}
                      </span>
                      <span className="font-mono tabular-nums shrink-0">
                        -{formatUsd(estimate.discountMin)} – -{formatUsd(estimate.discountMax)}
                      </span>
                    </div>
                  )}

                  {estimate.addonsTotal > 0 && (
                    <div className="flex items-center justify-between gap-3 text-neutral-300">
                      <span>
                        {t.estimator.addonsRowLabel} ({selectedAddons.length})
                      </span>
                      <span className="font-mono tabular-nums text-white shrink-0">
                        +{formatUsd(estimate.addonsTotal)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Prominent Clarifying Note + Direct Booking Shortcuts */}
                <div className="bg-white/[0.06] border border-[var(--cv-accent)]/40 rounded-lg p-3.5 sm:p-4 space-y-3">
                  <div className="flex items-start gap-2.5">
                    <Info
                      className="w-4 h-4 text-[var(--cv-accent)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <p className="text-xs font-bold tracking-wide text-[var(--cv-accent)]">
                        {t.estimator.estimateNoteTitle}
                      </p>
                      <p className="text-xs text-neutral-200 leading-relaxed">
                        {t.estimator.estimateNoteBody}
                      </p>
                      <p className="text-[11px] text-neutral-400 leading-relaxed">
                        {sec.disclaimer[language]}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-0.5">
                    <button
                      type="button"
                      onClick={openVirtualAssistant}
                      className="inline-flex items-center gap-1.5 bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-[#FFFFFF] text-xs font-bold px-3 py-2 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <MessageSquare className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{t.estimator.estimateNoteAssistantCta}</span>
                    </button>

                    <a
                      href="#schedule"
                      className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-[var(--cv-accent)] border border-white/15 text-xs font-semibold px-3 py-2 rounded-md transition-colors whitespace-nowrap"
                    >
                      <CalendarDays className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{t.estimator.estimateNoteCalendarCta}</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Lead Capture Form / Confirmation Card */}
              <div className="p-6 sm:p-7 bg-[var(--cv-dark-card)]">
                {lockedSummary ? (
                  <div className="space-y-4">
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/10 text-[var(--cv-accent)]">
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                    </div>

                    <div className="space-y-1">
                      <h3 className="font-display text-2xl font-bold text-white">
                        {t.estimator.confirmedTitle}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                        {t.estimator.confirmedSubtitle}
                      </p>
                    </div>

                    <div className="bg-[var(--cv-dark-surface)] border border-white/10 rounded-lg p-4 space-y-2 text-xs sm:text-sm">
                      <div className="flex justify-between gap-3">
                        <span className="text-neutral-400">{t.estimator.summaryAcreage}:</span>
                        <span className="font-semibold text-white text-right">
                          {lockedSummary.lotLabel}
                          {lockedSummary.hasBulkDiscount ? ` (${sec.bulkDiscountBadge[language]})` : ''}
                        </span>
                      </div>

                      <div className="flex justify-between gap-3">
                        <span className="text-neutral-400">{t.estimator.summaryDensity}:</span>
                        <span className="font-semibold text-white text-right">
                          {lockedSummary.densityLabel}
                        </span>
                      </div>

                      <div className="flex justify-between gap-3">
                        <span className="text-neutral-400">{t.estimator.summaryAddons}:</span>
                        <span className="text-white text-right">
                          {lockedSummary.addonLabels.length > 0
                            ? lockedSummary.addonLabels.join(', ')
                            : t.estimator.noAddonsSelected}
                        </span>
                      </div>

                      <div className="flex justify-between gap-3 pt-2 border-t border-white/10">
                        <span className="text-neutral-400">{t.estimator.summaryEstimate}:</span>
                        <span className="font-mono font-bold text-[var(--cv-accent)] tabular-nums text-right">
                          {formatUsd(lockedSummary.totalMin)} – {formatUsd(lockedSummary.totalMax)}
                        </span>
                      </div>

                      <div className="pt-2 border-t border-white/10 space-y-1">
                        <p className="text-neutral-400 text-xs">{t.estimator.summaryContact}:</p>
                        <p className="text-white font-medium">
                          {lockedSummary.name} ·{' '}
                          <span className="font-mono tabular-nums">{lockedSummary.phone}</span>
                        </p>
                        <p className="text-neutral-300 text-xs">{lockedSummary.address}</p>
                        <p className="text-neutral-400 text-xs">
                          {t.estimator.summaryTimeline}:{' '}
                          <span className="text-white">
                            {t.estimator.timelineOptions[lockedSummary.timelineIndex]}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 pt-1">
                      {biz.phone ? (
                        <a
                          href={biz.phoneHref}
                          onClick={(e) => {
                            e.preventDefault();
                            openCallModal();
                          }}
                          className="flex-1 inline-flex items-center justify-center gap-2 bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-[#FFFFFF] font-bold text-sm px-4 py-2.5 rounded-md transition-colors whitespace-nowrap"
                        >
                          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>
                            {language === 'es'
                              ? `Llamar a ${biz.shortName}`
                              : `Call ${biz.shortName}`}
                          </span>
                        </a>
                      ) : (
                        <a
                          href="https://www.facebook.com/ReynoldsLandManagement/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-2 bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-[#FFFFFF] font-bold text-sm px-4 py-2.5 rounded-md transition-colors whitespace-nowrap"
                        >
                          <span>
                            {language === 'es'
                              ? 'Escribir en Facebook'
                              : 'Message on Facebook'}
                          </span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setLockedSummary(null)}
                        className="text-xs sm:text-sm font-medium text-neutral-300 hover:text-white px-4 py-2.5 rounded-md border border-white/15 hover:border-white/30 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {t.estimator.adjustEstimateAction}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleLockSubmit} noValidate className="space-y-3.5">
                    <div className="space-y-1">
                      <h3 className="font-display text-2xl font-bold text-white leading-tight">
                        {sec.lockFormTitle[language]}
                      </h3>
                      <p className="text-xs text-neutral-300 leading-relaxed">
                        {sec.lockFormSubtitle[language]}
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="est-name"
                        className="block text-xs font-semibold text-neutral-200 mb-1"
                      >
                        {t.estimator.nameLabel}
                      </label>
                      <input
                        id="est-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.estimator.namePlaceholder}
                        className="w-full bg-[var(--cv-dark-surface)] border border-white/15 focus:border-[var(--cv-light-green)] focus:outline-none rounded-md px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="est-phone"
                        className="block text-xs font-semibold text-neutral-200 mb-1"
                      >
                        {t.estimator.phoneLabel}
                      </label>
                      <input
                        id="est-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.estimator.phonePlaceholder}
                        className="w-full bg-[var(--cv-dark-surface)] border border-white/15 focus:border-[var(--cv-light-green)] focus:outline-none rounded-md px-3.5 py-2.5 text-sm text-white font-mono placeholder:text-neutral-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="est-address"
                        className="block text-xs font-semibold text-neutral-200 mb-1"
                      >
                        {t.estimator.addressLabel}
                      </label>
                      <input
                        id="est-address"
                        type="text"
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder={t.estimator.addressPlaceholder}
                        className="w-full bg-[var(--cv-dark-surface)] border border-white/15 focus:border-[var(--cv-light-green)] focus:outline-none rounded-md px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="est-timeline"
                        className="block text-xs font-semibold text-neutral-200 mb-1"
                      >
                        {t.estimator.timelineLabel}
                      </label>
                      <select
                        id="est-timeline"
                        value={timelineIndex}
                        onChange={(e) => setTimelineIndex(Number(e.target.value))}
                        className="w-full bg-[var(--cv-dark-surface)] border border-white/15 focus:border-[var(--cv-light-green)] focus:outline-none rounded-md px-3.5 py-2.5 text-sm text-white"
                      >
                        {t.estimator.timelineOptions.map((option, idx) => (
                          <option
                            key={option}
                            value={idx}
                            className="bg-[var(--cv-dark-surface)] text-white"
                          >
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    {errorMsg && (
                      <p role="alert" className="text-xs text-[var(--cv-accent)] font-medium">
                        {errorMsg}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-[#FFFFFF] font-bold text-sm py-3 px-4 rounded-md transition-colors duration-150 cursor-pointer"
                    >
                      {t.estimator.lockSubmitButton}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
