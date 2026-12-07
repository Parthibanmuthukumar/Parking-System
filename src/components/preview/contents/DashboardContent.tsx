"use client";

import { useMemo, useState } from 'react';
import { Search, Bell } from 'lucide-react';
import { dashboardStats } from '@/lib/constants';
import { useConsole } from '../ConsoleContext';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const TREND = [40, 65, 45, 80, 55, 90, 70];

/**
 * DashboardContent - Overview tab content with live search & notifications
 */
export function DashboardContent() {
  const { lots, vehicles, devices, notifications, markAllNotificationsRead } = useConsole();
  const [query, setQuery] = useState('');
  const [showNotif, setShowNotif] = useState(false);

  const onlineDevicesCount = devices.filter((d) => d.status === 'Online').length;
  const unreadCount = notifications.filter((n) => n.unread).length;

  const searchHits = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const lotHits = lots
      .filter((l) => l.name.toLowerCase().includes(q))
      .map((l) => ({ type: 'Facility', label: l.name, detail: `${l.used}/${l.spaces} bays` }));
    const vehicleHits = vehicles
      .filter((v) => v.plate.toLowerCase().includes(q))
      .map((v) => ({ type: 'Vehicle', label: v.plate, detail: `${v.lot} · ${v.status}` }));
    return [...lotHits, ...vehicleHits].slice(0, 6);
  }, [query, lots, vehicles]);

  const stats = dashboardStats.map((s) =>
    s.label === 'Online Devices'
      ? { ...s, value: String(onlineDevicesCount) }
      : s,
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Operations Overview</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Real-time facility metrics across all gates</p>
        </div>
        <div className="relative flex items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search plates or lots..."
              className="pl-9 pr-3 py-1.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            {query.trim() && (
              <div className="absolute right-0 top-10 z-30 w-72 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg overflow-hidden">
                {searchHits.length === 0 ? (
                  <p className="px-3.5 py-2.5 text-xs text-slate-500 dark:text-slate-400">
                    No results for &ldquo;{query}&rdquo;.
                  </p>
                ) : (
                  searchHits.map((hit) => (
                    <div
                      key={`${hit.type}-${hit.label}`}
                      className="flex items-center justify-between px-3.5 py-2 border-b last:border-b-0 border-slate-100 dark:border-slate-800 text-xs"
                    >
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">{hit.label}</p>
                        <p className="text-slate-500 dark:text-slate-400">{hit.detail}</p>
                      </div>
                      <span className="text-[11px] font-medium text-blue-600 dark:text-blue-400">{hit.type}</span>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
          <button
            type="button"
            aria-label="Notifications"
            onClick={() => setShowNotif((prev) => !prev)}
            className="relative p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <Bell className="w-4 h-4 text-slate-600 dark:text-slate-400" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
            )}
          </button>
          {showNotif && (
            <div className="absolute right-0 top-11 z-30 w-80 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg overflow-hidden">
              <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-slate-100 dark:border-slate-800">
                <span className="text-xs font-semibold text-slate-900 dark:text-white">
                  Alerts ({unreadCount} unread)
                </span>
                <button
                  type="button"
                  onClick={markAllNotificationsRead}
                  className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Mark all read
                </button>
              </div>
              <div className="max-h-60 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                {notifications.map((n) => (
                  <div key={n.id} className="px-3.5 py-2.5">
                    <p className={`text-xs ${n.unread ? 'font-medium text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}>
                      {n.message}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">{n.time}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="card rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">{stat.label}</div>
              <stat.icon className="w-4 h-4 text-slate-400" />
            </div>
            <div className="text-2xl font-bold text-slate-900 dark:text-white mt-2">{stat.value}</div>
            <div className={`text-xs mt-1 font-medium ${stat.positive ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
              {stat.change} vs yesterday
            </div>
          </div>
        ))}
      </div>

      <div className="card rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-sm text-slate-900 dark:text-white">7-Day Revenue Trend</h4>
          <span className="text-xs text-slate-500 dark:text-slate-400">Daily gross collections</span>
        </div>
        <div className="h-44 flex items-end justify-center gap-4 pt-4">
          {TREND.map((h, i) => (
            <div key={DAYS[i]} className="flex flex-col items-center gap-2 flex-1 max-w-12 h-full justify-end">
              <div className="w-full bg-blue-600 dark:bg-blue-500 rounded-t-md transition-all" style={{ height: `${h}%` }} />
              <span className="text-[11px] text-slate-500 dark:text-slate-400">{DAYS[i]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
