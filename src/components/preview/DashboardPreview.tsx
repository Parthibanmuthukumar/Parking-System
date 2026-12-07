"use client";

import { useState } from 'react';
import Image from 'next/image';
import { sidebarItems } from '@/lib/constants';
import { ConsoleProvider } from './ConsoleContext';
import {
  DashboardContent,
  ParkingLotsContent,
  VehiclesContent,
  OrdersContent,
  BillingContent,
  DevicesContent,
  UsersContent,
  ReportsContent,
} from './contents';

type TabId = typeof sidebarItems[number]['id'];

/**
 * DashboardPreview - Interactive admin console preview with shared state
 */
export function DashboardPreview() {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardContent />;
      case 'parking-lots':
        return <ParkingLotsContent />;
      case 'vehicles':
        return <VehiclesContent />;
      case 'orders':
        return <OrdersContent />;
      case 'billing':
        return <BillingContent />;
      case 'devices':
        return <DevicesContent />;
      case 'users':
        return <UsersContent />;
      case 'reports':
        return <ReportsContent />;
      default:
        return <DashboardContent />;
    }
  };

  return (
    <ConsoleProvider>
      <section id="dashboard" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Operations Console
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              Admin Console Preview
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
              Monitor live occupancy, transactions, billing tariffs, and gate controllers in one place.
            </p>
          </div>

          <div className="card rounded-xl overflow-hidden shadow-lg">
            <div className="bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-2.5 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                <div className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                <div className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
              </div>
              <div className="flex-1 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
                Smart Park Console — app.smartpark.local
              </div>
            </div>

            <div className="md:hidden flex gap-1 overflow-x-auto p-2 bg-slate-50 dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-800">
              {sidebarItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                    activeTab === item.id
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex">
              <div className="hidden md:block w-56 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 min-h-[500px]">
                <div className="p-4 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <Image src="/logo-icon.svg" alt="Smart Park" width={26} height={26} />
                    <span className="font-semibold text-sm text-slate-900 dark:text-white">Smart Park</span>
                  </div>
                </div>
                <nav className="p-2 space-y-0.5">
                  {sidebarItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`sidebar-item w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-left ${
                        activeTab === item.id
                          ? 'active'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      <item.icon className="w-4 h-4" />
                      {item.label}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="flex-1 p-6 dashboard-preview min-h-[500px]">
                {renderContent()}
              </div>
            </div>
          </div>
        </div>
      </section>
    </ConsoleProvider>
  );
}
