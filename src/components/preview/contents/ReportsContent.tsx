"use client";

import { useState } from 'react';
import { Download } from 'lucide-react';
import { Button } from '@/components/ui';
import { downloadCsv } from '@/lib/csv';

const REPORT_PRESETS = {
  'This Month': {
    stats: [
      { label: 'Monthly Revenue', value: '$358,420' },
      { label: 'Total Sessions', value: '28,456' },
      { label: 'Avg Bay Occupancy', value: '86%' },
    ],
    chart: [
      { month: 'Jan', value: 60 },
      { month: 'Feb', value: 75 },
      { month: 'Mar', value: 65 },
      { month: 'Apr', value: 85 },
      { month: 'May', value: 70 },
      { month: 'Jun', value: 90 },
    ],
  },
  'Last Month': {
    stats: [
      { label: 'Monthly Revenue', value: '$312,840' },
      { label: 'Total Sessions', value: '25,110' },
      { label: 'Avg Bay Occupancy', value: '81%' },
    ],
    chart: [
      { month: 'Dec', value: 52 },
      { month: 'Jan', value: 60 },
      { month: 'Feb', value: 75 },
      { month: 'Mar', value: 65 },
      { month: 'Apr', value: 85 },
      { month: 'May', value: 70 },
    ],
  },
  'Last Quarter': {
    stats: [
      { label: 'Quarterly Revenue', value: '$986,150' },
      { label: 'Total Sessions', value: '81,920' },
      { label: 'Avg Bay Occupancy', value: '84%' },
    ],
    chart: [
      { month: 'Jan', value: 60 },
      { month: 'Feb', value: 75 },
      { month: 'Mar', value: 65 },
      { month: 'Apr', value: 85 },
      { month: 'May', value: 70 },
      { month: 'Jun', value: 90 },
    ],
  },
} as const;

type PeriodKey = keyof typeof REPORT_PRESETS;

/**
 * ReportsContent - Reports and monthly analytics tab
 */
export function ReportsContent() {
  const [period, setPeriod] = useState<PeriodKey>('This Month');
  const [exported, setExported] = useState(false);

  const current = REPORT_PRESETS[period];

  const handleExport = () => {
    downloadCsv(`smart-park-report-${period.toLowerCase().replace(/\s+/g, '-')}.csv`, [
      ['Metric', 'Value', 'Period'],
      ...current.stats.map((s) => [s.label, s.value, period]),
      ['', '', ''],
      ['Month', 'Index (%)', 'Period'],
      ...current.chart.map((c) => [c.month, c.value, period]),
    ]);
    setExported(true);
    setTimeout(() => setExported(false), 2000);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Reports &amp; Analytics</h3>
        <div className="flex gap-2">
          <select
            aria-label="Report period"
            value={period}
            onChange={(e) => setPeriod(e.target.value as PeriodKey)}
            className="px-3 py-1.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300"
          >
            {Object.keys(REPORT_PRESETS).map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
          <Button type="button" size="sm" onClick={handleExport}>
            <Download className="w-4 h-4 mr-1.5" />
            {exported ? 'Exported!' : 'Export'}
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {current.stats.map((stat) => (
          <div key={stat.label} className="card rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>
      <div className="card rounded-xl p-5">
        <h4 className="font-semibold text-sm text-slate-900 dark:text-white mb-4">
          Revenue Trend ({period})
        </h4>
        <div className="h-40 flex items-end justify-between gap-4">
          {current.chart.map((data) => (
            <div key={data.month} className="flex-1 flex flex-col items-center h-full justify-end">
              <div className="w-full bg-blue-600 dark:bg-blue-500 rounded-t-md transition-all" style={{ height: `${data.value}%` }} />
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-2">{data.month}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
