"use client";

import React, { createContext, useContext, useState } from 'react';
import {
  parkingLotsData,
  vehiclesData,
  ordersData,
  billingRulesData,
  devicesData,
  usersData,
} from '@/lib/constants';
import type {
  ParkingLot,
  Vehicle,
  Order,
  BillingRule,
  Device,
  User,
} from '@/types';

export interface NotificationItem {
  id: string;
  message: string;
  time: string;
  unread: boolean;
}

interface ConsoleContextValue {
  lots: ParkingLot[];
  vehicles: Vehicle[];
  orders: Order[];
  billingRules: BillingRule[];
  devices: Array<Device & { gateState?: 'Open' | 'Closed' }>;
  users: User[];
  notifications: NotificationItem[];
  addLot: (lot: ParkingLot) => void;
  adjustLotUsed: (name: string, delta: number) => void;
  logVehicle: (vehicle: Vehicle) => void;
  markVehicleExited: (plate: string) => void;
  addBillingRule: (rule: BillingRule) => void;
  toggleBillingRule: (name: string) => void;
  addDevice: (device: Device) => void;
  sendGateCommand: (name: string, gateState: 'Open' | 'Closed') => void;
  toggleDeviceStatus: (name: string) => void;
  inviteUser: (user: User) => void;
  toggleUserStatus: (name: string) => void;
  markAllNotificationsRead: () => void;
}

const ConsoleContext = createContext<ConsoleContextValue | null>(null);

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  { id: 'n1', message: 'ANPR Camera #2 reported offline at Metro Plaza · Lane C', time: '2m ago', unread: true },
  { id: 'n2', message: 'Northgate Terminal 3 reached 93% bay capacity', time: '14m ago', unread: true },
  { id: 'n3', message: 'Order ORD-1003 settled ($45.00 via QR Checkout)', time: '32m ago', unread: false },
];

export function ConsoleProvider({ children }: { children: React.ReactNode }) {
  const [lots, setLots] = useState<ParkingLot[]>(() => [...parkingLotsData]);
  const [vehicles, setVehicles] = useState<Vehicle[]>(() => [...vehiclesData]);
  const [orders] = useState<Order[]>(() => [...ordersData]);
  const [billingRules, setBillingRules] = useState<BillingRule[]>(() => [...billingRulesData]);
  const [devices, setDevices] = useState<Array<Device & { gateState?: 'Open' | 'Closed' }>>(() =>
    devicesData.map((d) => ({ ...d })),
  );
  const [users, setUsers] = useState<User[]>(() => [...usersData]);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  const pushNotification = (message: string) => {
    setNotifications((prev) => [
      { id: `n-${Date.now()}`, message, time: 'Just now', unread: true },
      ...prev.slice(0, 9),
    ]);
  };

  const addLot = (lot: ParkingLot) => {
    setLots((prev) => [lot, ...prev]);
    pushNotification(`Added facility "${lot.name}" (${lot.spaces} bays)`);
  };

  const adjustLotUsed = (name: string, delta: number) => {
    setLots((prev) =>
      prev.map((l) =>
        l.name === name
          ? { ...l, used: Math.max(0, Math.min(l.spaces, l.used + delta)) }
          : l,
      ),
    );
  };

  const logVehicle = (vehicle: Vehicle) => {
    setVehicles((prev) => [vehicle, ...prev]);
    pushNotification(`Vehicle ${vehicle.plate} entered ${vehicle.lot}`);
  };

  const markVehicleExited = (plate: string) => {
    setVehicles((prev) =>
      prev.map((v) => (v.plate === plate ? { ...v, status: 'Exited' } : v)),
    );
    pushNotification(`Vehicle ${plate} marked as exited`);
  };

  const addBillingRule = (rule: BillingRule) => {
    setBillingRules((prev) => [rule, ...prev]);
    pushNotification(`Created billing rule "${rule.name}"`);
  };

  const toggleBillingRule = (name: string) => {
    setBillingRules((prev) =>
      prev.map((r) =>
        r.name === name
          ? { ...r, status: r.status === 'Active' ? 'Paused' : 'Active' }
          : r,
      ),
    );
  };

  const addDevice = (device: Device) => {
    setDevices((prev) => [{ ...device }, ...prev]);
    pushNotification(`Registered ${device.name} at ${device.location}`);
  };

  const sendGateCommand = (name: string, gateState: 'Open' | 'Closed') => {
    setDevices((prev) =>
      prev.map((d) => (d.name === name ? { ...d, gateState } : d)),
    );
    pushNotification(`Sent "${gateState} Gate" command to ${name}`);
  };

  const toggleDeviceStatus = (name: string) => {
    setDevices((prev) =>
      prev.map((d) =>
        d.name === name ? { ...d, status: d.status === 'Online' ? 'Offline' : 'Online' } : d,
      ),
    );
  };

  const inviteUser = (user: User) => {
    setUsers((prev) => [user, ...prev]);
    pushNotification(`Invited ${user.name} (${user.role})`);
  };

  const toggleUserStatus = (name: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.name === name ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' } : u,
      ),
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  return (
    <ConsoleContext.Provider
      value={{
        lots,
        vehicles,
        orders,
        billingRules,
        devices,
        users,
        notifications,
        addLot,
        adjustLotUsed,
        logVehicle,
        markVehicleExited,
        addBillingRule,
        toggleBillingRule,
        addDevice,
        sendGateCommand,
        toggleDeviceStatus,
        inviteUser,
        toggleUserStatus,
        markAllNotificationsRead,
      }}
    >
      {children}
    </ConsoleContext.Provider>
  );
}

export function useConsole() {
  const ctx = useContext(ConsoleContext);
  if (!ctx) throw new Error('useConsole must be used inside ConsoleProvider');
  return ctx;
}
