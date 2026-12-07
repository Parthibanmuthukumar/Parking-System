"use client";

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button, Input, Modal } from '@/components/ui';
import { useConsole } from '../ConsoleContext';

/**
 * DevicesContent - Hardware & gate control tab
 */
export function DevicesContent() {
  const { devices, lots, addDevice, sendGateCommand, toggleDeviceStatus } = useConsole();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    type: 'Gate Controller',
    location: `${lots[0]?.name ?? 'Metro Plaza'} · Lane A`,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.location.trim()) return;
    addDevice({
      name: form.name.trim(),
      type: form.type,
      status: 'Online',
      location: form.location.trim(),
    });
    setForm({
      name: '',
      type: 'Gate Controller',
      location: `${lots[0]?.name ?? 'Metro Plaza'} · Lane A`,
    });
    setOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Device Control</h3>
        <Button type="button" size="sm" onClick={() => setOpen(true)}>
          <Plus className="w-4 h-4 mr-1.5" />
          Register Device
        </Button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {devices.map((device) => {
          const online = device.status === 'Online';
          return (
            <div key={device.name} className="card rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="font-medium text-sm text-slate-900 dark:text-white">{device.name}</div>
                <button
                  type="button"
                  onClick={() => toggleDeviceStatus(device.name)}
                  title="Click to toggle connection status"
                  className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                >
                  <span className={`w-2 h-2 rounded-full ${online ? 'bg-emerald-500' : 'bg-red-500'}`} />
                  {device.status}
                </button>
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">{device.type}</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">{device.location}</div>
              {device.gateState && (
                <div className="mt-2 text-xs font-medium text-blue-600 dark:text-blue-400">
                  Command sent: {device.gateState}
                </div>
              )}
              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => sendGateCommand(device.name, 'Open')}
                  className="px-3 py-1 text-xs font-medium border border-slate-200 dark:border-slate-700 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
                >
                  Open Gate
                </button>
                <button
                  type="button"
                  onClick={() => sendGateCommand(device.name, 'Closed')}
                  className="px-3 py-1 text-xs font-medium border border-slate-200 dark:border-slate-700 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
                >
                  Close Gate
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Register Hardware Device"
        description="Bind a barrier controller or ANPR camera to a lane."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Device Name"
            placeholder="e.g. Entry Barrier #2"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Device Type
            </label>
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white"
            >
              <option>Gate Controller</option>
              <option>LPR Camera</option>
              <option>Ground Sensor</option>
              <option>EV Charger</option>
            </select>
          </div>
          <Input
            label="Facility & Lane"
            placeholder="e.g. Metro Plaza · Lane C"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            required
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="secondary" size="sm" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Register Device
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
