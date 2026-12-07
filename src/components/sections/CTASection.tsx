import Link from 'next/link';
import { ArrowRight, Calendar } from 'lucide-react';
import { ctaStats } from '@/lib/constants';

/**
 * CTASection - Clean dark call-to-action band
 */
export function CTASection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900 dark:bg-[#080b11] border-b border-slate-800">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          Ready to modernize your parking operations?
        </h2>
        <p className="mt-4 text-base text-slate-300 max-w-xl mx-auto">
          Explore the interactive operations console or speak with our team about multi-site hardware integration.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-3.5 justify-center">
          <Link href="#dashboard">
            <button className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-colors">
              Explore Live Console
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
          <Link href="#contact">
            <button className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-slate-700 text-slate-200 text-sm font-semibold rounded-lg hover:bg-slate-800 transition-colors">
              <Calendar className="w-4 h-4" />
              Schedule a Walkthrough
            </button>
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
          {ctaStats.map((stat) => (
            <div
              key={stat.label}
              className="px-5 py-4 bg-slate-800/60 rounded-xl border border-slate-700/80"
            >
              <div className="text-2xl font-bold text-white">
                {stat.value}
              </div>
              <div className="text-xs text-slate-400 mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
