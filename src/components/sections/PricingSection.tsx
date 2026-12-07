import Link from 'next/link';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui';
import { pricingData } from '@/lib/constants';

/**
 * PricingSection - Clean enterprise pricing tiers
 */
export function PricingSection() {
  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-900/40 border-y border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Pricing
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Transparent Deployment Plans
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Flexible deployment plans for single-lot facilities or managed multi-site cloud operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {pricingData.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-xl p-7 bg-white dark:bg-slate-900 border flex flex-col justify-between ${
                plan.highlighted
                  ? 'border-blue-600 dark:border-blue-500 ring-1 ring-blue-600/20 shadow-md'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    {plan.name}
                  </h3>
                  {plan.highlighted && (
                    <span className="px-2.5 py-0.5 bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 rounded-md text-xs font-medium">
                      Recommended
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
                  {plan.description}
                </p>

                <div className="mt-5 pb-5 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-3xl font-bold text-slate-900 dark:text-white">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-sm text-slate-500 dark:text-slate-400 ml-1">{plan.period}</span>
                  )}
                </div>

                <ul className="mt-6 space-y-3 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2.5">
                      <span className="w-4 h-4 rounded-full bg-emerald-50 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3" />
                      </span>
                      <span className="text-slate-700 dark:text-slate-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="#contact"
                className="block mt-8"
              >
                <Button
                  variant={plan.highlighted ? 'primary' : 'secondary'}
                  className="w-full py-2.5 text-sm font-medium rounded-lg"
                >
                  {plan.cta}
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
