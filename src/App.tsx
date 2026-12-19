/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { ArrowRight, Download, Factory, Menu, X } from 'lucide-react';
import { HaiderLogo, downloadHaiderLogoSvg } from './components/HaiderLogo';
import { ProductShowcase } from './components/ProductShowcase';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ContactQuoteSection } from './components/ContactQuoteSection';
import { HERO_IMAGE, KEY_METRICS, ProductCategory } from './data/catalog';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [quoteCategory, setQuoteCategory] = useState<Exclude<ProductCategory, 'all'>>('paint');
  const [quoteSize, setQuoteSize] = useState<string>('4 Liters (Gallon)');

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectSpecForQuote = (
    category: Exclude<ProductCategory, 'all'>,
    sizeLabel: string
  ) => {
    setQuoteCategory(category);
    setQuoteSize(sizeLabel);
    scrollToSection('contact');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        {/* Top Bar Contract: 3 zones separated by gap-8 */}
        <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
            {/* Zone 1: Single-line brand mark */}
            <a
              href="#top"
              className="whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 rounded"
              aria-label="Haider Cans home"
            >
              <HaiderLogo variant="dark" size="sm" />
            </a>

            {/* Zone 2: 4 concise single-line nav links */}
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
            >
              <a
                href="#products"
                className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-sky-600"
              >
                Products
              </a>
              <a
                href="#capabilities"
                className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-sky-600"
              >
                Capabilities
              </a>
              <a
                href="#clients"
                className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-sky-600"
              >
                Clients
              </a>
              <a
                href="#contact"
                className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-sky-600"
              >
                Contact
              </a>
            </nav>

            {/* Zone 3: 1 primary CTA */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-sky-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
              >
                Request Quote
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Menu className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <nav
              aria-label="Mobile navigation"
              className="md:hidden border-t border-slate-200 bg-white px-6 py-4 flex flex-col gap-3 text-sm font-medium text-slate-700"
            >
              <a
                href="#products"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-sky-700"
              >
                Products
              </a>
              <a
                href="#capabilities"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-sky-700"
              >
                Capabilities
              </a>
              <a
                href="#clients"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-sky-700"
              >
                Clients
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-sky-700"
              >
                Contact
              </a>
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="mt-1 w-full py-2.5 px-4 text-sm font-semibold text-white bg-slate-900 rounded-lg text-center cursor-pointer"
              >
                Request Quote
              </button>
            </nav>
          )}
        </header>

        <main id="top" className="flex-1">
          {/* Hero Section */}
          <section className="relative bg-slate-950 text-white overflow-hidden">
            <div className="absolute inset-0">
              {!heroImgFailed ? (
                <img
                  src={HERO_IMAGE}
                  alt="Automated tinplate paint can production line at Haider Cans"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover opacity-55"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-slate-900 via-slate-950 to-sky-950 flex items-center justify-end pr-16 opacity-60">
                  <Factory className="w-40 h-40 text-slate-800" aria-hidden="true" />
                </div>
              )}
              <div
                className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/45"
                aria-hidden="true"
              />
            </div>

            <div className="relative max-w-6xl mx-auto px-6 py-20 lg:py-28">
              <div className="max-w-2xl">
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="text-xs sm:text-sm font-medium text-sky-400 tracking-wide mb-4"
                >
                  Haider Cans · Industrial Tinplate Packaging · haidercans.com
                </motion.p>

                <motion.h1
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display font-bold tracking-tight text-white text-balance leading-[1.08] mb-6"
                  style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)' }}
                >
                  Precision Paint, Oil &amp; Custom Tin Cans at Competitive Factory Pricing
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl mb-8"
                >
                  Built for high-speed filling lines and demanding chemical formulations. We supply
                  leak-tested metal containers from 250 ml to 20 Liters for major paint brands
                  including Diamond Paints, Marvel Paints, and national lubricant manufacturers.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-wrap items-center gap-5"
                >
                  <button
                    type="button"
                    onClick={() => scrollToSection('contact')}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-sky-600 hover:bg-sky-500 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                  >
                    Request Manufacturing Quote
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <a
                    href="#products"
                    className="text-sm font-medium text-slate-200 hover:text-white underline underline-offset-4 decoration-slate-500 hover:decoration-white transition-colors whitespace-nowrap shrink-0"
                  >
                    Explore Container Specifications
                  </a>
                </motion.div>
              </div>
            </div>

            {/* Full-width 4-Column KPI Strip */}
            <div className="relative border-t border-slate-800/90 bg-slate-950/85 backdrop-blur-sm">
              <div className="max-w-6xl mx-auto px-6 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                {KEY_METRICS.map((metric, idx) => (
                  <motion.div
                    key={metric.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.22 + idx * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="space-y-1"
                  >
                    <p className="font-display font-bold text-2xl sm:text-3xl text-white tabular-nums">
                      {metric.value}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-amber-400">
                      {metric.label}
                    </p>
                    <p className="text-xs text-slate-400">{metric.detail}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Products & Interactive Size Specifier */}
          <ProductShowcase onSelectSpecForQuote={handleSelectSpecForQuote} />

          {/* Manufacturing Quality, Competitive Pricing & Target Clients */}
          <CapabilitiesSection onJumpToContact={() => scrollToSection('contact')} />

          {/* Direct Contact & Interactive Quote Request */}
          <ContactQuoteSection
            preselectedCategory={quoteCategory}
            preselectedSize={quoteSize}
          />
        </main>

        {/* Quiet Footer */}
        <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 py-12">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
              <div className="md:col-span-5 space-y-4">
                <HaiderLogo variant="light" size="md" />
                <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
                  Precision tinplate paint cans, oil cans, and custom metal containers engineered for
                  quality and competitive unit economics.
                </p>
                <button
                  type="button"
                  onClick={downloadHaiderLogoSvg}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
                  Download Vector Logo (.SVG)
                </button>
              </div>

              <div className="md:col-span-3 space-y-2.5 text-sm">
                <p className="font-semibold text-white">Navigation</p>
                <ul className="space-y-2">
                  <li>
                    <a href="#products" className="hover:text-white transition-colors">
                      Paint &amp; Oil Cans
                    </a>
                  </li>
                  <li>
                    <a href="#capabilities" className="hover:text-white transition-colors">
                      Quality &amp; Pricing
                    </a>
                  </li>
                  <li>
                    <a href="#clients" className="hover:text-white transition-colors">
                      Industry Clients
                    </a>
                  </li>
                  <li>
                    <a href="#contact" className="hover:text-white transition-colors">
                      Request Quote
                    </a>
                  </li>
                </ul>
              </div>

              <div className="md:col-span-4 space-y-2.5 text-sm">
                <p className="font-semibold text-white">Direct Contacts</p>
                <ul className="space-y-2 font-mono text-xs tabular-nums">
                  <li>
                    <a href="tel:+923356727266" className="hover:text-white transition-colors">
                      +92 335 6727266
                    </a>{' '}
                    ·{' '}
                    <a
                      href="mailto:faiziullah.ashraf@gmail.com"
                      className="hover:text-white transition-colors"
                    >
                      faiziullah.ashraf@gmail.com
                    </a>
                  </li>
                  <li>
                    <a href="tel:+923222212226" className="hover:text-white transition-colors">
                      +92 322 2212226
                    </a>{' '}
                    ·{' '}
                    <a
                      href="mailto:waqarsheikh887@gmail.com"
                      className="hover:text-white transition-colors"
                    >
                      waqarsheikh887@gmail.com
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
              <p>© {new Date().getFullYear()} Haider Cans (haidercans.com). All rights reserved.</p>
              <p>Industrial Metal Packaging · Paint Cans · Oil Cans · Custom Tooling</p>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
