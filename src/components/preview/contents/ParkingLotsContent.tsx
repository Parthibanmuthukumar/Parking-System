"use client";

import { useState } from 'react';
import { Minus, Plus, Warehouse } from 'lucide-react';
import { Button, Input, Modal } from '@/components/ui';
import { useConsole } from '../ConsoleContext';

/**
 * ParkingLotsContent - Parking facilities management tab
 */
export function ParkingLotsContent() {
  const { lots, addLot, adjustLotUsed } = useConsole();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    address: '',
    spaces: '400',
    used: '0',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.address.trim()) return;
    const spaces = Math.max(1, Number(form.spaces) || 100);
    const used = Math.max(0, Math.min(spaces, Number(form.used) || 0));
    addLot({
      name: form.name.trim(),
      address: form.address.trim(),
      spaces,
      used,
    });
    setForm({ name: '', address: '', spaces: '400', used: '0' });
    setOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Parking Facilities</h3>
        <Button type="button" size="sm" onClick={() => setOpen(true)}>
          <Plus className="w-4 h-4 mr-1.5" />
          Add Facility
        </Button>
      </div>
      <div className="grid gap-3">
        {lots.map((lot) => {
          const pct = Math.round((lot.used / lot.spaces) * 100);
          return (
            <div key={lot.name} className="card rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900/60 flex items-center justify-center">
                  <Warehouse className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <div className="font-medium text-sm text-slate-900 dark:text-white">{lot.name}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{lot.address}</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label={`Decrease occupancy for ${lot.name}`}
                    onClick={() => adjustLotUsed(lot.name, -1)}
                    className="p-1 rounded border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Increase occupancy for ${lot.name}`}
                    onClick={() => adjustLotUsed(lot.name, 1)}
                    className="p-1 rounded border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="text-right min-w-24">
                  <div className="text-sm font-medium text-slate-900 dark:text-white">
                    {lot.used}/{lot.spaces} bays
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{pct}% occupied</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Add Parking Facility"
        description="Register a new garage or surface lot."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Facility Name"
            placeholder="e.g. Harborview South Garage"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <Input
            label="Street Address"
            placeholder="e.g. 210 Pier Ave, Boston, MA"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            required
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Total Bays"
              type="number"
              min={1}
              value={form.spaces}
              onChange={(e) => setForm({ ...form, spaces: e.target.value })}
              required
            />
            <Input
              label="Occupied Bays"
              type="number"
              min={0}
              value={form.used}
              onChange={(e) => setForm({ ...form, used: e.target.value })}
              required
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="secondary" size="sm" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Save Facility
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
