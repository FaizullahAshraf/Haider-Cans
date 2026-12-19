import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { CONTACT_DESKS, ProductCategory } from '../data/catalog';

interface ContactQuoteSectionProps {
  preselectedCategory: Exclude<ProductCategory, 'all'>;
  preselectedSize: string;
}

interface FormState {
  company: string;
  email: string;
  phone: string;
  category: Exclude<ProductCategory, 'all'>;
  sizeSpec: string;
  monthlyQuantity: string;
  notes: string;
}

export const ContactQuoteSection: React.FC<ContactQuoteSectionProps> = ({
  preselectedCategory,
  preselectedSize,
}) => {
  const [form, setForm] = useState<FormState>({
    company: '',
    email: '',
    phone: '',
    category: preselectedCategory,
    sizeSpec: preselectedSize || '4 Liters (Gallon)',
    monthlyQuantity: '10,000 – 50,000 units',
    notes: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedValue, setCopiedValue] = useState<string | null>(null);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      category: preselectedCategory,
      sizeSpec: preselectedSize || prev.sizeSpec,
    }));
  }, [preselectedCategory, preselectedSize]);

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedValue(value);
      setTimeout(() => setCopiedValue(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted context; tel:/mailto: remain active
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.company.trim()) {
      nextErrors.company = 'Please enter your company or brand name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid business email address.';
    }
    if (!/^[+\d\s()-]{7,}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid contact phone or WhatsApp number.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const categoryLabel =
    form.category === 'paint'
      ? 'Paint Cans'
      : form.category === 'oil'
      ? 'Oil & Lubricant Cans'
      : 'Custom-Size Containers';

  const mailtoSubject = encodeURIComponent(
    `Manufacturing Quote Request: ${form.company} — ${categoryLabel} (${form.sizeSpec})`
  );
  const mailtoBody = encodeURIComponent(
    `Company: ${form.company}\nEmail: ${form.email}\nPhone: ${form.phone}\nProduct Category: ${categoryLabel}\nSize / Specification: ${form.sizeSpec}\nMonthly Volume: ${form.monthlyQuantity}\nNotes: ${form.notes || 'None'}`
  );
  const mailtoHref = `mailto:faiziullah.ashraf@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

  const whatsappText = encodeURIComponent(
    `Assalam-o-Alaikum Haider Cans, we would like a quote for ${categoryLabel} (${form.sizeSpec}), monthly quantity: ${form.monthlyQuantity}. Company: ${form.company}, Email: ${form.email}. ${form.notes}`
  );
  const whatsappHref = `https://wa.me/923356727266?text=${whatsappText}`;

  return (
    <section id="contact" className="py-20 lg:py-28 bg-slate-900 text-slate-100">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Sales & Procurement Desks */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <p className="text-xs font-medium text-sky-400 tracking-wide mb-2">
                Direct Factory Sales · haidercans.com
              </p>
              <h2 className="text-3xl lg:text-4xl font-display font-bold tracking-tight text-white text-balance mb-4">
                Request Pricing or Physical Can Samples
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                Speak directly with our production and commercial desks for tiered paint can
                contracts, lubricant container tooling, and factory-floor dispatch schedules.
              </p>
            </div>

            <div className="space-y-4">
              {CONTACT_DESKS.map((desk) => (
                <div
                  key={desk.id}
                  className="p-6 rounded-xl bg-slate-800/70 border border-slate-700/80 space-y-4"
                >
                  <div>
                    <p className="text-xs text-amber-400 font-medium mb-1">{desk.label}</p>
                    <p className="text-sm text-slate-300">{desk.focus}</p>
                  </div>

                  <div className="space-y-2.5 pt-3 border-t border-slate-700/70">
                    <div className="flex items-center justify-between gap-3">
                      <a
                        href={desk.phoneHref}
                        className="inline-flex items-center gap-2.5 font-mono text-sm font-medium text-white hover:text-sky-400 transition-colors tabular-nums"
                      >
                        <Phone className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
                        <span>{desk.phoneDisplay}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(desk.phoneDisplay)}
                        className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors px-2 py-1 rounded cursor-pointer"
                        aria-label={`Copy phone number ${desk.phoneDisplay}`}
                      >
                        {copiedValue === desk.phoneDisplay ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                            <span className="text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <a
                        href={`mailto:${desk.email}`}
                        className="inline-flex items-center gap-2.5 text-sm text-slate-200 hover:text-sky-400 transition-colors truncate"
                      >
                        <Mail className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
                        <span className="truncate">{desk.email}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(desk.email)}
                        className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors px-2 py-1 rounded shrink-0 cursor-pointer"
                        aria-label={`Copy email ${desk.email}`}
                      >
                        {copiedValue === desk.email ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                            <span className="text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Validated Manufacturing Quote Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-xl bg-white text-slate-900 p-6 sm:p-10 border border-slate-200"
          >
            {submitted ? (
              <div className="py-6 space-y-6">
                <div className="w-11 h-11 rounded-lg bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-700">
                  <Check className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-2xl font-display font-bold text-slate-900 mb-2">
                    Quote Specification Prepared
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Your inquiry for{' '}
                    <span className="font-semibold text-slate-900">
                      {categoryLabel} ({form.sizeSpec})
                    </span>{' '}
                    is ready. Dispatch it directly to our sales desks via Email or WhatsApp to
                    receive same-day factory pricing and sample lead times.
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono text-slate-700 space-y-1.5">
                  <div>Company: {form.company}</div>
                  <div>Contact: {form.phone} · {form.email}</div>
                  <div>Estimated Volume: {form.monthlyQuantity}</div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    Send via Email
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    Send via WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="border-b border-slate-200 pb-4">
                  <h3 className="text-xl font-display font-bold text-slate-900">
                    Get a Factory-Direct Quote
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Share your container size and monthly volume for competitive unit pricing.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-company"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Company / Paint Brand Name
                    </label>
                    <input
                      id="quote-company"
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="e.g. Diamond Paints, Marvel Paints"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600"
                    />
                    {errors.company && (
                      <p className="text-xs text-red-600 mt-1">{errors.company}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+92 3XX XXXXXXX"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600"
                    />
                    {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-email"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Business Email
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="procurement@company.com"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600"
                    />
                    {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-category"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Container Category
                    </label>
                    <select
                      id="quote-category"
                      value={form.category}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          category: e.target.value as Exclude<ProductCategory, 'all'>,
                        })
                      }
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600"
                    >
                      <option value="paint">Paint Cans &amp; Pails (250 ml – 20 L)</option>
                      <option value="oil">Oil &amp; Lubricant Cans (500 ml – 5 L)</option>
                      <option value="custom">Custom Size &amp; Offset Printed Cans</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-size"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Target Size / Specification
                    </label>
                    <input
                      id="quote-size"
                      type="text"
                      value={form.sizeSpec}
                      onChange={(e) => setForm({ ...form, sizeSpec: e.target.value })}
                      placeholder="e.g. 4 Liters, 20L Pail, or Custom mm"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-volume"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Estimated Monthly Volume
                    </label>
                    <select
                      id="quote-volume"
                      value={form.monthlyQuantity}
                      onChange={(e) => setForm({ ...form, monthlyQuantity: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600"
                    >
                      <option value="5,000 – 10,000 units">5,000 – 10,000 units</option>
                      <option value="10,000 – 50,000 units">10,000 – 50,000 units</option>
                      <option value="50,000 – 150,000 units">50,000 – 150,000 units</option>
                      <option value="150,000+ units (Contract)">150,000+ units (Contract)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-notes"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Lining, Lithography or Delivery Requirements (Optional)
                  </label>
                  <textarea
                    id="quote-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Specify internal epoxy lacquer, custom tin printing colors, bail handle preference, or plant city..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    Direct routing to faiziullah.ashraf@gmail.com &amp; waqarsheikh887@gmail.com
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    Request Manufacturing Quote
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
