'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '@/context/ShopContext';
import { openLeadWidget } from '@/utils/widgetTrigger';
import LuxuryButton from '../common/LuxuryButton';
import {
  Sparkles,
  Diamond,
  HeartHandshake,
  MessageSquare,
  Clock,
  ShieldCheck,
} from 'lucide-react';

interface DiamondCutOption {
  id: string;
  label: string;
  fullName: string;
  ratio: string;
  facets: number;
  character: string;
  multiplier: number;
  icon: string;
}

const DIAMOND_CUTS: DiamondCutOption[] = [
  {
    id: 'emerald',
    label: 'Emerald',
    fullName: 'Emerald',
    ratio: '1.45 : 1',
    facets: 57,
    character: 'Hall of Mirrors step-cut architecture favored by Place Vendôme connoisseurs.',
    multiplier: 1.06,
    icon: '⬟',
  },
  {
    id: 'cushion',
    label: 'Old Mine Cushion',
    fullName: 'Old Mine Cushion',
    ratio: '1.05 : 1',
    facets: 64,
    character: 'Soft pillowed silhouette with romantic antique candlelight dispersion.',
    multiplier: 1.02,
    icon: '◈',
  },
  {
    id: 'oval',
    label: 'Royal Oval',
    fullName: 'Royal Oval',
    ratio: '1.38 : 1',
    facets: 58,
    character: 'Graceful elongated spread maximizing surface brilliance along the finger.',
    multiplier: 1.08,
    icon: '⬭',
  },
  {
    id: 'brilliant',
    label: 'Round Brilliant',
    fullName: 'Round Brilliant',
    ratio: '1.00 : 1',
    facets: 58,
    character: 'Maximum optical fire engineered for 360-degree symmetrical light return.',
    multiplier: 1.12,
    icon: '○',
  },
  {
    id: 'pear',
    label: 'Teardrop Pear',
    fullName: 'Teardrop Pear',
    ratio: '1.55 : 1',
    facets: 58,
    character: 'Sculptural teardrop poise uniting round brilliance with a delicate marquise tip.',
    multiplier: 1.04,
    icon: '◊',
  },
];

const PRECIOUS_METALS = [
  { id: 'yellow-gold', name: '18k Yellow Gold', swatch: 'bg-[#d4af37]', adder: 0 },
  { id: 'rose-gold', name: '18k Rose Gold', swatch: 'bg-[#d89c8a]', adder: 400 },
  { id: 'platinum-950', name: '950 Platinum', swatch: 'bg-[#d8dce3]', adder: 1400 },
] as const;

const STUDIO_EASE = [0.22, 1, 0.36, 1] as const;

export default function BridalEditorial() {
  const [selectedCut, setSelectedCut] = useState<DiamondCutOption>(DIAMOND_CUTS[2]); // Default Royal Oval
  const [selectedMetal, setSelectedMetal] = useState<(typeof PRECIOUS_METALS)[number]>(
    PRECIOUS_METALS[2]
  ); // Default 950 Platinum
  const [caratWeight, setCaratWeight] = useState<number>(2.5);

  const { openVIPModal, formatPrice } = useShop();

  const formattedCarat = caratWeight.toFixed(2);
  const creationSummary = `${formattedCarat} ct ${selectedCut.fullName} Diamond in ${selectedMetal.name}`;

  const { minEstimateUsd, maxEstimateUsd, craftingTimeline } = useMemo(() => {
    // Non-linear Type IIa diamond valuation curve calibrated to Place Vendôme commissions
    const baseUsd = 9800 * Math.pow(caratWeight, 1.52) * selectedCut.multiplier + selectedMetal.adder;
    const min = Math.round((baseUsd * 0.92) / 100) * 100;
    const max = Math.round((baseUsd * 1.12) / 100) * 100;
    const timeline =
      caratWeight >= 3.5
        ? '6–8 weeks (Rare Lot Sourcing & Hand Setting)'
        : '4–6 weeks (Wax Carving & Atelier Setting)';
    return { minEstimateUsd: min, maxEstimateUsd: max, craftingTimeline: timeline };
  }, [caratWeight, selectedCut.multiplier, selectedMetal.adder]);

  const indicativeRange = `${formatPrice(minEstimateUsd)} – ${formatPrice(maxEstimateUsd)}`;
  const prefilledCommissionSubject = `Bespoke Commission: ${creationSummary} (Est. ${indicativeRange})`;

  return (
    <section
      id="bridal"
      className="relative z-10 py-24 sm:py-32 bg-[#0a0908] overflow-hidden border-t border-[#c5a059]/20"
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-radial-luxury opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Dark-Studio Couture Bridal Photography */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: STUDIO_EASE }}
            className="lg:col-span-5 relative aspect-[3/4] bg-[#0c0c11] border border-[#c5a059]/30 overflow-hidden lg:sticky lg:top-24"
          >
            <Image
              src="/images/studio/bridal-tiara-suite.jpg"
              alt="Maison D'Orval Reine Blanche Tiara & Emerald-Cut Eternity Suite"
              fill
              quality={92}
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover brightness-[0.88] contrast-[1.06] transition-transform duration-1000 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-transparent to-black/35" />

            {/* Corner Badge */}
            <div className="absolute top-5 left-5 p-3.5 sm:p-4 bg-black/65 backdrop-blur-md border border-[#c5a059]/30 max-w-[82%]">
              <span className="text-[9.5px] tracking-[0.26em] uppercase font-sans text-[#c5a059] block font-medium">
                Bespoke Bridal Studio
              </span>
              <p className="font-serif text-sm text-[#faf7f2] mt-0.5">
                The Reine Blanche Tiara & Solitaire Atelier
              </p>
            </div>

            {/* Bottom Spec Mirror Tag */}
            <div className="absolute bottom-5 left-5 right-5 p-4 bg-black/70 backdrop-blur-md border-l-2 border-[#c5a059]">
              <span className="text-[9px] tracking-[0.24em] uppercase font-sans text-[#c5a059] block">
                Selected Silhouette
              </span>
              <p className="font-serif text-base text-[#faf7f2] mt-0.5">
                {creationSummary}
              </p>
            </div>
          </motion.div>

          {/* Right Column: Interactive Bespoke Commission Studio */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: STUDIO_EASE }}
            className="lg:col-span-7 space-y-6"
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" />
                <span className="text-[11px] tracking-[0.3em] uppercase font-sans text-[#c5a059] font-medium">
                  L’Art de la Cérémonie • Bespoke Commission Studio
                </span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#faf7f2] leading-[1.15]">
                The Architecture of <br />
                <span className="italic font-serif font-normal text-gold-gradient">
                  Eternal Devotion
                </span>
              </h2>

              <p className="mt-4 text-sm sm:text-base text-[#b3ada2] font-sans font-light leading-relaxed">
                Configure your sovereign solitaire below. Select diamond cut, precious alloy, and carat weight to preview real-time Place Vendôme atelier specifications and indicative investment.
              </p>
            </div>

            {/* 3 Tactile Controls Card */}
            <div className="p-5 sm:p-6 bg-[#0c0c11] border border-[#c5a059]/25 space-y-6">
              {/* Control 1: Diamond Cut Selector */}
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
                  <span className="text-[11px] uppercase tracking-[0.2em] font-sans text-[#f4e8cb] flex items-center gap-2">
                    <Diamond className="w-3.5 h-3.5 text-[#c5a059]" />
                    1. Diamond Cut Silhouette
                  </span>
                  <span className="text-[10px] text-[#c5a059] font-sans uppercase tracking-widest">
                    Type IIa Dossier
                  </span>
                </div>

                <div className="grid grid-cols-2 min-[420px]:grid-cols-3 sm:grid-cols-5 gap-2">
                  {DIAMOND_CUTS.map((cut) => (
                    <button
                      key={cut.id}
                      type="button"
                      onClick={() => setSelectedCut(cut)}
                      className={`py-2.5 px-2 min-h-[54px] text-center border transition-all ${
                        selectedCut.id === cut.id
                          ? 'border-[#c5a059] bg-[#c5a059]/12 text-[#f4e8cb]'
                          : 'border-white/10 bg-transparent text-[#858074] hover:border-white/30 hover:text-[#faf7f2]'
                      }`}
                    >
                      <span className="text-base block mb-0.5 leading-none">{cut.icon}</span>
                      <span className="text-[9.5px] font-sans uppercase tracking-wider block leading-tight">
                        {cut.label}
                      </span>
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedCut.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: STUDIO_EASE }}
                    className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px] text-[#9a958b] font-sans"
                  >
                    <span>{selectedCut.character}</span>
                    <span className="text-[#c5a059] shrink-0">
                      {selectedCut.facets} Facets • {selectedCut.ratio}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Control 2: Precious Metal Selector */}
              <div className="space-y-3 pt-2 border-t border-white/10">
                <span className="text-[11px] uppercase tracking-[0.2em] font-sans text-[#f4e8cb] block">
                  2. Precious Metal Alloy
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {PRECIOUS_METALS.map((metal) => (
                    <button
                      key={metal.id}
                      type="button"
                      onClick={() => setSelectedMetal(metal)}
                      className={`px-3.5 py-3 min-h-[44px] border text-left transition-all flex items-center gap-2.5 ${
                        selectedMetal.id === metal.id
                          ? 'border-[#c5a059] bg-[#c5a059]/12 text-[#f4e8cb]'
                          : 'border-white/10 bg-[#08080b] text-[#9a958b] hover:border-white/30 hover:text-[#faf7f2]'
                      }`}
                    >
                      <span
                        className={`w-3.5 h-3.5 rounded-full border border-white/30 shrink-0 ${metal.swatch}`}
                      />
                      <span className="text-[11px] font-sans tracking-[0.12em] uppercase">
                        {metal.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Control 3: Center Stone Carat Slider (1.0 ct - 5.0 ct, 0.25 ct steps) */}
              <div className="space-y-3 pt-2 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="bespoke-carat-slider"
                    className="text-[11px] uppercase tracking-[0.2em] font-sans text-[#f4e8cb]"
                  >
                    3. Center Stone Weight
                  </label>
                  <span className="font-serif text-xl text-gold-gradient font-normal">
                    {formattedCarat} ct
                  </span>
                </div>

                <div className="py-2">
                  <input
                    id="bespoke-carat-slider"
                    type="range"
                    min={1.0}
                    max={5.0}
                    step={0.25}
                    value={caratWeight}
                    onChange={(e) => setCaratWeight(parseFloat(e.target.value))}
                    aria-label="Center stone carat weight"
                    className="w-full h-1.5 bg-white/15 appearance-none cursor-pointer accent-[#c5a059]"
                  />
                  <div className="flex justify-between text-[10px] font-sans text-[#7a766c] mt-2 tracking-wider">
                    <span>1.00 ct</span>
                    <span>2.00 ct</span>
                    <span>3.00 ct</span>
                    <span>4.00 ct</span>
                    <span>5.00 ct</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Atelier Specification Card */}
            <div className="p-5 sm:p-6 bg-[#0a0a0f] border border-[#c5a059]/40 shadow-[0_20px_50px_rgba(0,0,0,0.65)] space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
                <div>
                  <span className="text-[9.5px] tracking-[0.26em] uppercase font-sans text-[#c5a059] block">
                    Live Atelier Specification Dossier
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#faf7f2] mt-0.5">
                    {creationSummary}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#c5a059]/10 border border-[#c5a059]/30 text-[9.5px] uppercase tracking-[0.18em] text-[#e5c378] self-start sm:self-center shrink-0">
                  <ShieldCheck className="w-3 h-3 text-[#c5a059]" />
                  <span>GIA / Type IIa</span>
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                <div className="p-3.5 bg-white/[0.02] border border-white/10 space-y-1">
                  <span className="text-[9.5px] uppercase tracking-[0.2em] text-[#8e8a7f] flex items-center gap-1.5">
                    <Clock className="w-3 h-3 text-[#c5a059]" />
                    Atelier Crafting Timeline
                  </span>
                  <p className="text-[#faf7f2] font-medium">{craftingTimeline}</p>
                </div>

                <div className="p-3.5 bg-white/[0.02] border border-white/10 space-y-1">
                  <span className="text-[9.5px] uppercase tracking-[0.2em] text-[#8e8a7f] block">
                    Indicative Commission Investment
                  </span>
                  <p className="font-serif text-lg sm:text-xl text-[#f4e8cb]">
                    {indicativeRange}
                  </p>
                </div>
              </div>

              {/* Dual Concierge & Salon CTAs */}
              <div className="pt-1 flex flex-col sm:flex-row gap-3">
                <LuxuryButton
                  variant="solid"
                  size="md"
                  onClick={() => openLeadWidget(() => openVIPModal(prefilledCommissionSubject))}
                  className="w-full sm:flex-1 justify-center"
                  icon={<MessageSquare className="w-3.5 h-3.5" />}
                >
                  Scope This Creation with AI Concierge
                </LuxuryButton>

                <LuxuryButton
                  variant="primary"
                  size="md"
                  onClick={() => openVIPModal(prefilledCommissionSubject)}
                  className="w-full sm:flex-1 justify-center"
                  icon={<HeartHandshake className="w-3.5 h-3.5" />}
                >
                  Book Private Atelier Viewing
                </LuxuryButton>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
