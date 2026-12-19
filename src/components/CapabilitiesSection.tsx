import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import {
  CAPABILITIES,
  COMPARISON_ROWS,
  SEAM_QUALITY_IMAGE,
  TARGET_BRANDS,
} from '../data/catalog';

interface CapabilitiesSectionProps {
  onJumpToContact: () => void;
}

export const CapabilitiesSection: React.FC<CapabilitiesSectionProps> = ({ onJumpToContact }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <>
      {/* Manufacturing Quality & Competitive Pricing Section */}
      <section id="capabilities" className="py-20 lg:py-28 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-medium text-sky-700 tracking-wide mb-2">
              Quality &amp; Value Advantage
            </p>
            <h2 className="text-3xl lg:text-4xl font-display font-bold tracking-tight text-slate-900 text-balance">
              Tighter Seam Tolerances. More Competitive Per-Can Pricing.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 rounded-xl overflow-hidden border border-slate-200 bg-slate-900 min-h-[320px] relative"
            >
              {!imgFailed ? (
                <img
                  src={SEAM_QUALITY_IMAGE}
                  alt="Electrolytic tinplate steel coils feeding high-speed double-seaming can line"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-slate-300">
                  <ShieldCheck className="w-10 h-10 text-sky-400 mb-3" />
                  <p className="font-display font-semibold text-white">
                    Electrolytic Tinplate &amp; Double-Seam Line
                  </p>
                </div>
              )}
              <div
                className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent flex items-end p-6"
              >
                <div>
                  <p className="font-mono text-xs text-amber-400 tabular-nums mb-1">
                    ETP Grade · ±0.01 mm Tolerance
                  </p>
                  <p className="text-sm font-medium text-white">
                    Zero-leak double-seam testing on every production batch before dispatch.
                  </p>
                </div>
              </div>
            </motion.div>

            <div className="lg:col-span-7 flex flex-col justify-between divide-y divide-slate-200 border-t border-b border-slate-200">
              {CAPABILITIES.map((item, idx) => (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="py-6 first:pt-4 last:pb-4 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-5 flex items-baseline gap-3">
                    <span className="font-mono text-xs font-medium text-sky-700 tabular-nums shrink-0">
                      {item.number}
                    </span>
                    <h3 className="text-base font-display font-bold text-slate-900">
                      {item.title}
                    </h3>
                  </div>
                  <p className="sm:col-span-7 text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience & Industry Comparison */}
      <section id="clients" className="py-20 lg:py-28 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-sky-700 tracking-wide mb-2">
                Built for Coatings &amp; Lubricant Leaders
              </p>
              <h2 className="text-3xl lg:text-4xl font-display font-bold tracking-tight text-slate-900 text-balance">
                Trusted Packaging Specs for Diamond Paints, Marvel Paints &amp; National Brands
              </h2>
            </div>
            <button
              type="button"
              onClick={onJumpToContact}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold text-slate-900 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              Book Sample Evaluation
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* 4-Column Industry Fit Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {TARGET_BRANDS.map((brand, idx) => (
              <motion.div
                key={brand.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="p-6 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-slate-500 font-medium mb-2">{brand.sector}</p>
                  <h3 className="text-lg font-display font-bold text-slate-900 mb-3">
                    {brand.name}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{brand.fit}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Why Procurement Teams Switch to Haider Cans */}
          <div className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50">
            <div className="px-6 py-5 bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-lg font-display font-bold">
                Why Paint &amp; Oil Procurement Teams Choose Haider Cans
              </h3>
              <span className="text-xs text-slate-300 font-mono">
                Quality vs. Unit Economics Benchmark
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-100/80 text-xs font-semibold text-slate-600">
                    <th className="py-3.5 px-6">Procurement Factor</th>
                    <th className="py-3.5 px-6 text-sky-800">Haider Cans Standard</th>
                    <th className="py-3.5 px-6 text-slate-500">Conventional Market Supply</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.metric} className="bg-white">
                      <td className="py-4 px-6 font-semibold text-slate-900 whitespace-nowrap">
                        {row.metric}
                      </td>
                      <td className="py-4 px-6 font-medium text-slate-900">{row.haider}</td>
                      <td className="py-4 px-6 text-slate-500">{row.standard}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
