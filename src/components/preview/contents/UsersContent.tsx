"use client";

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Badge, Button, Input, Modal } from '@/components/ui';
import { useConsole } from '../ConsoleContext';

const ROLE_PERMS: Record<string, string> = {
  Admin: 'Full System Access',
  Operations: 'Lots, Devices, Reports',
  Finance: 'Orders, Billing, Exports',
};

/**
 * UsersContent - User & role management tab
 */
export function UsersContent() {
  const { users, inviteUser, toggleUserStatus } = useConsole();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    role: 'Operations',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    inviteUser({
      name: form.name.trim(),
      role: form.role,
      perms: ROLE_PERMS[form.role] ?? 'Standard Access',
      status: 'Active',
    });
    setForm({ name: '', role: 'Operations' });
    setOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Users &amp; Roles</h3>
        <Button type="button" size="sm" onClick={() => setOpen(true)}>
          <Plus className="w-4 h-4 mr-1.5" />
          Invite User
        </Button>
      </div>
      <div className="card rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-slate-800/80">
            <tr>
              <th className="text-left p-3 text-slate-600 dark:text-slate-400 font-medium">Name</th>
              <th className="text-left p-3 text-slate-600 dark:text-slate-400 font-medium">Role</th>
              <th className="text-left p-3 text-slate-600 dark:text-slate-400 font-medium">Permissions</th>
              <th className="text-left p-3 text-slate-600 dark:text-slate-400 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.name} className="border-t border-slate-100 dark:border-slate-800">
                <td className="p-3 font-medium text-slate-900 dark:text-white">{u.name}</td>
                <td className="p-3 text-slate-600 dark:text-slate-400">{u.role}</td>
                <td className="p-3 text-slate-600 dark:text-slate-400">{u.perms}</td>
                <td className="p-3">
                  <button
                    type="button"
                    onClick={() => toggleUserStatus(u.name)}
                    title="Click to toggle user status"
                    className="cursor-pointer"
                  >
                    <Badge variant={u.status === 'Active' ? 'success' : 'error'}>{u.status}</Badge>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Invite Team Member"
        description="Assign an operational role and access scope."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Full Name"
            placeholder="e.g. Hannah Kim"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Role
            </label>
            <select
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white"
            >
              <option>Admin</option>
              <option>Operations</option>
              <option>Finance</option>
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="secondary" size="sm" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Send Invite
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
