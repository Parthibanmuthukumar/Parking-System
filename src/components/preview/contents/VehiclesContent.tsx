"use client";

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Badge, Button, Input, Modal } from '@/components/ui';
import { useConsole } from '../ConsoleContext';

/**
 * VehiclesContent - Vehicle entry/exit log tab
 */
export function VehiclesContent() {
  const { vehicles, lots, logVehicle, markVehicleExited } = useConsole();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    plate: '',
    type: 'Visitor',
    lot: lots[0]?.name ?? 'Metro Plaza Garage',
  });

  const filtered = vehicles.filter(
    (v) =>
      v.plate.toLowerCase().includes(query.trim().toLowerCase()) ||
      v.lot.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.plate.trim()) return;
    const now = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    logVehicle({
      plate: form.plate.trim().toUpperCase(),
      type: form.type,
      time: now,
      lot: form.lot,
      status: 'Parked',
    });
    setForm({ plate: '', type: 'Visitor', lot: lots[0]?.name ?? 'Metro Plaza Garage' });
    setOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Vehicle Log</h3>
        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by plate or lot..."
            className="px-3.5 py-1.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          {query && (
            <Button type="button" variant="secondary" size="sm" onClick={() => setQuery('')}>
              Reset
            </Button>
          )}
          <Button type="button" size="sm" onClick={() => setOpen(true)}>
            <Plus className="w-4 h-4 mr-1.5" />
            Log Entry
          </Button>
        </div>
      </div>

      <div className="card rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-slate-800/80">
            <tr>
              <th className="text-left p-3 text-slate-600 dark:text-slate-400 font-medium">License Plate</th>
              <th className="text-left p-3 text-slate-600 dark:text-slate-400 font-medium">Pass Type</th>
              <th className="text-left p-3 text-slate-600 dark:text-slate-400 font-medium">Entry Time</th>
              <th className="text-left p-3 text-slate-600 dark:text-slate-400 font-medium">Facility</th>
              <th className="text-left p-3 text-slate-600 dark:text-slate-400 font-medium">Status</th>
              <th className="text-right p-3 text-slate-600 dark:text-slate-400 font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((v) => (
              <tr key={`${v.plate}-${v.time}`} className="border-t border-slate-100 dark:border-slate-800">
                <td className="p-3 font-medium text-slate-900 dark:text-white">{v.plate}</td>
                <td className="p-3 text-slate-600 dark:text-slate-400">{v.type}</td>
                <td className="p-3 text-slate-600 dark:text-slate-400">{v.time}</td>
                <td className="p-3 text-slate-600 dark:text-slate-400">{v.lot}</td>
                <td className="p-3">
                  <Badge variant={v.status === 'Parked' ? 'success' : 'default'}>
                    {v.status}
                  </Badge>
                </td>
                <td className="p-3 text-right">
                  {v.status === 'Parked' ? (
                    <button
                      type="button"
                      onClick={() => markVehicleExited(v.plate)}
                      className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      Mark Exited
                    </button>
                  ) : (
                    <span className="text-xs text-slate-400">Completed</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Log Vehicle Entry"
        description="Simulate an ANPR gate entry record."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="License Plate"
            placeholder="e.g. CA-908TRK"
            value={form.plate}
            onChange={(e) => setForm({ ...form, plate: e.target.value })}
            required
          />
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Pass Type
            </label>
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white"
            >
              <option>Visitor</option>
              <option>Monthly Pass</option>
              <option>VIP</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Facility
            </label>
            <select
              value={form.lot}
              onChange={(e) => setForm({ ...form, lot: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white"
            >
              {lots.map((l) => (
                <option key={l.name} value={l.name}>
                  {l.name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="secondary" size="sm" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Record Entry
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
