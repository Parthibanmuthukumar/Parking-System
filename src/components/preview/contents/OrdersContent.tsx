"use client";

import { useState } from 'react';
import { Download } from 'lucide-react';
import { Badge, Button } from '@/components/ui';
import { downloadCsv } from '@/lib/csv';
import { useConsole } from '../ConsoleContext';

/**
 * OrdersContent - Payment orders tab with real CSV export
 */
export function OrdersContent() {
  const { orders } = useConsole();
  const [exported, setExported] = useState(false);

  const handleExport = () => {
    downloadCsv('smart-park-orders.csv', [
      ['Order ID', 'License Plate', 'Amount', 'Method', 'Status'],
      ...orders.map((o) => [o.id, o.plate, o.amount, o.method, o.status]),
    ]);
    setExported(true);
    setTimeout(() => setExported(false), 2000);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Payment Orders</h3>
        <Button type="button" variant="secondary" size="sm" onClick={handleExport}>
          <Download className="w-4 h-4 mr-1.5" />
          {exported ? 'Exported!' : 'Export CSV'}
        </Button>
      </div>
      <div className="card rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-slate-800/80">
            <tr>
              <th className="text-left p-3 text-slate-600 dark:text-slate-400 font-medium">Order ID</th>
              <th className="text-left p-3 text-slate-600 dark:text-slate-400 font-medium">License Plate</th>
              <th className="text-left p-3 text-slate-600 dark:text-slate-400 font-medium">Amount</th>
              <th className="text-left p-3 text-slate-600 dark:text-slate-400 font-medium">Method</th>
              <th className="text-left p-3 text-slate-600 dark:text-slate-400 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-t border-slate-100 dark:border-slate-800">
                <td className="p-3 font-medium text-slate-900 dark:text-white">{o.id}</td>
                <td className="p-3 text-slate-600 dark:text-slate-400">{o.plate}</td>
                <td className="p-3 font-medium text-slate-900 dark:text-white">{o.amount}</td>
                <td className="p-3 text-slate-600 dark:text-slate-400">{o.method}</td>
                <td className="p-3">
                  <Badge variant="success">{o.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
