import { statsData } from '@/lib/constants';

/**
 * StatsSection - Key platform performance metrics
 */
export function StatsSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {statsData.map((stat) => (
            <div
              key={stat.label}
              className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center"
            >
              <div className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
                {stat.value}
              </div>
              <div className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
