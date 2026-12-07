import { Check } from 'lucide-react';
import { Card } from '@/components/ui';
import { solutionsData } from '@/lib/constants';

/**
 * SolutionsSection - Industry deployment scenarios
 */
export function SolutionsSection() {
  return (
    <section id="solutions" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-900/40 border-y border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Deployment Models
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Built for Every Facility Type
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Flexible multi-tenant rules tailored for commercial retail, residential garages, and public transit hubs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {solutionsData.map((solution, index) => (
            <Card
              key={solution.title}
              className={`p-7 relative ${
                index === 1 ? 'border-blue-500 dark:border-blue-500 ring-1 ring-blue-500/30' : ''
              }`}
            >
              {index === 1 && (
                <div className="absolute top-5 right-5 px-2.5 py-0.5 bg-blue-600 rounded-md text-xs font-medium text-white">
                  Popular
                </div>
              )}

              <div className="w-11 h-11 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900/60 flex items-center justify-center mb-5">
                <solution.icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>

              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                {solution.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                {solution.description}
              </p>

              <ul className="space-y-2.5 text-sm">
                {solution.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5">
                    <span className="w-4 h-4 rounded-full bg-emerald-50 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3" />
                    </span>
                    <span className="text-slate-700 dark:text-slate-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
