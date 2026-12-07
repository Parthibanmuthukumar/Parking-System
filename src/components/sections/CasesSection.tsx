import Link from 'next/link';
import { MapPin, Quote, Users, Building2, ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui';
import { casesData } from '@/lib/constants';

/**
 * CasesSection - Customer deployment case studies
 */
export function CasesSection() {
  return (
    <section id="cases" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Deployments
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Customer Case Studies
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Trusted by facility operators managing high-throughput garages and commercial lots.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {casesData.map((caseItem) => (
            <Card key={caseItem.company} className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between mb-5">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                      {caseItem.company}
                    </h3>
                    <div className="flex items-center gap-1.5 mt-1 text-xs text-slate-500 dark:text-slate-400">
                      <span>{caseItem.industry}</span>
                      <span>·</span>
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{caseItem.location}</span>
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-slate-700 dark:text-slate-300" />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-5 p-3.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 rounded-lg">
                  {caseItem.stats.map((stat) => (
                    <div key={stat.label} className="text-center">
                      <div className="text-base font-bold text-slate-900 dark:text-white">{stat.value}</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="relative">
                  <Quote className="w-4 h-4 text-slate-300 dark:text-slate-600 mb-1.5" />
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                    {caseItem.quote}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900/60 flex items-center justify-center">
                  <Users className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <div className="text-sm font-medium text-slate-900 dark:text-white">
                    {caseItem.author}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {caseItem.position}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="#contact">
            <button className="inline-flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors font-medium group">
              Request a full deployment brief
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
