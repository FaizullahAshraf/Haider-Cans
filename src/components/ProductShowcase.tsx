import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, Layers, Ruler } from 'lucide-react';
import {
  PRODUCT_CATALOG,
  CONTAINER_PRESETS,
  ProductCategory,
  ContainerSpecPreset,
} from '../data/catalog';

interface ProductShowcaseProps {
  onSelectSpecForQuote: (category: Exclude<ProductCategory, 'all'>, sizeLabel: string) => void;
}

const FILTER_OPTIONS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All Containers' },
  { id: 'paint', label: 'Paint Cans' },
  { id: 'oil', label: 'Oil Cans' },
  { id: 'custom', label: 'Custom Sizes' },
];

export const ProductShowcase: React.FC<ProductShowcaseProps> = ({ onSelectSpecForQuote }) => {
  const [activeFilter, setActiveFilter] = useState<ProductCategory>('all');
  const [activePreset, setActivePreset] = useState<ContainerSpecPreset>(CONTAINER_PRESETS[1]);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProducts =
    activeFilter === 'all'
      ? PRODUCT_CATALOG
      : PRODUCT_CATALOG.filter((item) => item.category === activeFilter);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="products" className="py-20 lg:py-28 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-xs font-medium text-sky-700 tracking-wide mb-2">
              Product Range · Factory-Direct Manufacturing
            </p>
            <h2 className="text-3xl lg:text-4xl font-display font-bold tracking-tight text-slate-900 text-balance">
              Engineered Metal Containers for Paint, Oil &amp; Custom Formulations
            </h2>
          </motion.div>

          {/* Segmented filter tabs */}
          <div
            role="tablist"
            aria-label="Filter product categories"
            className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.id)}
                  className={`relative px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                    isActive ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="productFilterPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-white rounded-md shadow-sm border border-slate-200/80"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16">
          <AnimatePresence mode="popLayout">
            {visibleProducts.map((product) => {
              const isFeatured = activeFilter === 'all' && product.featured;
              return (
                <motion.article
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className={`group bg-slate-50 rounded-xl border border-slate-200 overflow-hidden flex flex-col ${
                    isFeatured ? 'lg:col-span-2 lg:grid lg:grid-cols-12 items-stretch' : ''
                  }`}
                >
                  <div
                    className={`relative overflow-hidden bg-slate-900 ${
                      isFeatured ? 'lg:col-span-7 aspect-[4/3] lg:aspect-auto lg:min-h-[360px]' : 'aspect-[4/3]'
                    }`}
                  >
                    {!failedImages[product.id] ? (
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() => handleImageError(product.id)}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-slate-800 to-slate-950 text-slate-300">
                        <Layers className="w-10 h-10 text-sky-400 mb-3" />
                        <span className="font-display font-semibold text-base text-white">
                          {product.title}
                        </span>
                        <span className="text-xs text-slate-400 mt-1">{product.volumeRange}</span>
                      </div>
                    )}
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>

                  <div
                    className={`p-6 sm:p-8 flex flex-col justify-between ${
                      isFeatured ? 'lg:col-span-5' : 'flex-1'
                    }`}
                  >
                    <div>
                      <p className="text-xs text-slate-500 font-medium mb-2">{product.kicker}</p>
                      <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 tracking-tight mb-3 text-balance">
                        {product.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                        {product.description}
                      </p>

                      <ul className="space-y-2.5 mb-8 border-t border-slate-200 pt-5">
                        {product.specs.map((spec) => (
                          <li
                            key={spec}
                            className="flex items-start gap-2.5 text-sm text-slate-700"
                          >
                            <Check
                              className="w-4 h-4 text-sky-700 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-200">
                      <span className="font-mono text-xs text-slate-600 tabular-nums">
                        {product.volumeRange}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectSpecForQuote(product.category, product.volumeRange)}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:text-sky-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                      >
                        Request Pricing
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Interactive Container Dimension & Custom Size Specifier */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-xl bg-slate-900 text-slate-100 border border-slate-800 p-6 sm:p-10"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2 text-sky-400 text-xs font-medium mb-2">
                <Ruler className="w-4 h-4" aria-hidden="true" />
                <span>Interactive Container Specifier · Standard &amp; Custom Tooling</span>
              </div>
              <h3 className="text-2xl font-display font-bold text-white tracking-tight">
                Inspect Dimensions &amp; Tinplate Gauge Before You Order
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {CONTAINER_PRESETS.map((preset) => {
                const isSelected = activePreset.id === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setActivePreset(preset)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                      isSelected
                        ? 'bg-sky-600 text-white'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 items-center">
            {/* Animated Blueprint Schematic */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center rounded-lg bg-slate-950/70 border border-slate-800 p-8 min-h-[280px] relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePreset.id}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center"
                >
                  <svg
                    width="220"
                    height="210"
                    viewBox="0 0 220 210"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-label={`Blueprint profile for ${activePreset.label}`}
                  >
                    {/* Blueprint grid */}
                    <path
                      d="M20 185H200M35 20V195"
                      stroke="#1E293B"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />
                    {activePreset.shape === 'rectangular' ? (
                      <g>
                        <rect
                          x={110 - activePreset.visualWidth / 2}
                          y={180 - activePreset.visualHeight}
                          width={activePreset.visualWidth}
                          height={activePreset.visualHeight}
                          rx="4"
                          fill="#1E293B"
                          stroke="#38BDF8"
                          strokeWidth="2"
                        />
                        <rect
                          x={110 - activePreset.visualWidth / 2 + 12}
                          y={180 - activePreset.visualHeight - 12}
                          width="24"
                          height="12"
                          rx="2"
                          fill="#F59E0B"
                        />
                        <path
                          d={`M${110 - activePreset.visualWidth / 2 + 10} ${
                            180 - activePreset.visualHeight + 28
                          }H${110 + activePreset.visualWidth / 2 - 10}`}
                          stroke="#475569"
                          strokeWidth="1.5"
                        />
                      </g>
                    ) : (
                      <g>
                        {/* Cylinder / Pail Body */}
                        <path
                          d={`M${110 - activePreset.visualWidth / 2} ${
                            180 - activePreset.visualHeight
                          }V172C${110 - activePreset.visualWidth / 2} 180 ${
                            110 + activePreset.visualWidth / 2
                          } 180 ${110 + activePreset.visualWidth / 2} 172V${
                            180 - activePreset.visualHeight
                          }`}
                          fill="#1E293B"
                          stroke="#38BDF8"
                          strokeWidth="2"
                        />
                        <ellipse
                          cx="110"
                          cy={180 - activePreset.visualHeight}
                          rx={activePreset.visualWidth / 2}
                          ry="10"
                          fill="#0F172A"
                          stroke="#38BDF8"
                          strokeWidth="2"
                        />
                        <ellipse
                          cx="110"
                          cy={180 - activePreset.visualHeight}
                          rx={activePreset.visualWidth / 2 - 12}
                          ry="5"
                          stroke="#F59E0B"
                          strokeWidth="1.5"
                        />
                        {activePreset.shape === 'pail' && (
                          <path
                            d={`M${110 - activePreset.visualWidth / 2} ${
                              180 - activePreset.visualHeight + 18
                            }C${110 - activePreset.visualWidth / 2 - 18} ${
                              180 - activePreset.visualHeight + 55
                            } ${110 + activePreset.visualWidth / 2 + 18} ${
                              180 - activePreset.visualHeight + 55
                            } ${110 + activePreset.visualWidth / 2} ${
                              180 - activePreset.visualHeight + 18
                            }`}
                            stroke="#94A3B8"
                            strokeWidth="2"
                            strokeDasharray="4 2"
                          />
                        )}
                      </g>
                    )}

                    {/* Dimension callouts */}
                    <line
                      x1={110 + activePreset.visualWidth / 2 + 14}
                      y1={180 - activePreset.visualHeight}
                      x2={110 + activePreset.visualWidth / 2 + 14}
                      y2="178"
                      stroke="#F59E0B"
                      strokeWidth="1.5"
                    />
                    <text
                      x={110 + activePreset.visualWidth / 2 + 20}
                      y={180 - activePreset.visualHeight / 2}
                      fill="#F59E0B"
                      fontSize="11"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {activePreset.heightMm}
                    </text>
                    <text
                      x="110"
                      y="199"
                      textAnchor="middle"
                      fill="#94A3B8"
                      fontSize="11"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      Ø {activePreset.diameterMm}
                    </text>
                  </svg>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Tabular Spec Breakdown */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePreset.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
                    <h4 className="text-xl font-display font-bold text-white">
                      {activePreset.label}
                    </h4>
                    <span className="font-mono text-sm text-amber-400 tabular-nums">
                      {activePreset.capacity}
                    </span>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 border-t border-b border-slate-800 py-5 mb-6">
                    <div>
                      <dt className="text-xs text-slate-400 mb-1">Diameter / Footprint</dt>
                      <dd className="font-mono text-sm text-white tabular-nums">
                        {activePreset.diameterMm}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-400 mb-1">Container Height</dt>
                      <dd className="font-mono text-sm text-white tabular-nums">
                        {activePreset.heightMm}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-400 mb-1">Electrolytic Tinplate Gauge</dt>
                      <dd className="font-mono text-sm text-white tabular-nums">
                        {activePreset.tinplateGauge}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-400 mb-1">Closure &amp; Sealing</dt>
                      <dd className="text-sm font-medium text-white">{activePreset.closure}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-400 mb-1">Internal Lacquer / Lining</dt>
                      <dd className="text-sm font-medium text-white">{activePreset.lining}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-400 mb-1">Primary Applications</dt>
                      <dd className="text-sm text-slate-300">{activePreset.applications}</dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <p className="text-xs text-slate-400">
                      Available plain silver, white-coated, or full CMYK custom offset lithographed.
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        onSelectSpecForQuote(activePreset.category, activePreset.label)
                      }
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                    >
                      Quote This Specification
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
