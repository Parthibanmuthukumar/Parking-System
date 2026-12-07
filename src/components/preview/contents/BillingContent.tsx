"use client";

import { useState } from 'react';
import { CreditCard, Plus } from 'lucide-react';
import { Badge, Button, Input, Modal } from '@/components/ui';
import { useConsole } from '../ConsoleContext';

/**
 * BillingContent - Billing rules management tab
 */
export function BillingContent() {
  const { billingRules, addBillingRule, toggleBillingRule } = useConsole();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    type: 'Hourly',
    rule: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.rule.trim()) return;
    addBillingRule({
      name: form.name.trim(),
      type: form.type,
      rule: form.rule.trim(),
      status: 'Active',
    });
    setForm({ name: '', type: 'Hourly', rule: '' });
    setOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Billing Rules</h3>
        <Button type="button" size="sm" onClick={() => setOpen(true)}>
          <Plus className="w-4 h-4 mr-1.5" />
          Add Rule
        </Button>
      </div>
      <div className="grid gap-3">
        {billingRules.map((rule) => (
          <div key={rule.name} className="card rounded-xl p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900/60 flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <div className="font-medium text-sm text-slate-900 dark:text-white">
                  {rule.name} <span className="text-xs font-normal text-slate-400">· {rule.type}</span>
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{rule.rule}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => toggleBillingRule(rule.name)}
              title="Click to toggle status"
              className="cursor-pointer"
            >
              <Badge variant={rule.status === 'Active' ? 'success' : 'warning'}>{rule.status}</Badge>
            </button>
          </div>
        ))}
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Add Billing Rule"
        description="Configure a parking tariff or discount rule."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Rule Name"
            placeholder="e.g. Evening Flat Rate"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Rule Type
            </label>
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white"
            >
              <option>Hourly</option>
              <option>Subscription</option>
              <option>Discount</option>
              <option>Flat Rate</option>
            </select>
          </div>
          <Input
            label="Pricing Description"
            placeholder="e.g. $10.00 flat after 6:00 PM"
            value={form.rule}
            onChange={(e) => setForm({ ...form, rule: e.target.value })}
            required
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="secondary" size="sm" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Save Rule
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
