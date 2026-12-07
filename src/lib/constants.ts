/**
 * Constants and static data for the application
 */

import {
  Car,
  CreditCard,
  BarChart3,
  Shield,
  Zap,
  Smartphone,
  Users,
  TrendingUp,
  Building2,
  LayoutDashboard,
  Warehouse,
  FileText,
  Settings,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Server,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

// Navigation items
export const navItems = [
  { label: 'Features', href: '#features' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Case Studies', href: '#cases' },
  { label: 'Pricing', href: '#pricing' },
] as const;

// Tech stack badges
export const techStack = ['Go', 'Kratos', 'PostgreSQL', 'Redis', 'RocketMQ', 'Microservices', 'Docker', 'Kubernetes'] as const;

// Dashboard sidebar items
export const sidebarItems = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Overview' },
  { id: 'parking-lots', icon: Warehouse, label: 'Parking Lots' },
  { id: 'vehicles', icon: Car, label: 'Vehicles' },
  { id: 'orders', icon: FileText, label: 'Orders' },
  { id: 'billing', icon: CreditCard, label: 'Billing Rules' },
  { id: 'devices', icon: Settings, label: 'Devices' },
  { id: 'users', icon: Users, label: 'Users & Roles' },
  { id: 'reports', icon: BarChart3, label: 'Reports' },
] as const;

// Stats data
export const statsData = [
  { value: '99.5%', label: 'Plate Recognition Accuracy' },
  { value: '10ms', label: 'Avg API Response' },
  { value: '1,000+', label: 'Active Facilities' },
  { value: '24/7', label: 'Operations Support' },
] as const;

// Features data
export const featuresData: Array<{
  icon: LucideIcon;
  title: string;
  description: string;
}> = [
  {
    icon: Car,
    title: 'License Plate Recognition',
    description: 'High-accuracy ANPR camera integration supporting multi-region plates with 99.5% recognition rate.',
  },
  {
    icon: CreditCard,
    title: 'Dynamic Billing Engine',
    description: 'Configurable pricing rules supporting tiered rates, peak-hour schedules, monthly passes, and VIP discounts.',
  },
  {
    icon: Smartphone,
    title: 'Contactless Payments',
    description: 'Supports QR scan-to-pay, Apple Pay, card checkout, and automated exit reconciliation.',
  },
  {
    icon: BarChart3,
    title: 'Live Operations Analytics',
    description: 'Real-time occupancy tracking, revenue trends, and multi-lot performance reporting.',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Encrypted transaction logs, JWT authentication, and granular role-based access control.',
  },
  {
    icon: Zap,
    title: 'High Concurrency',
    description: 'Distributed Go + Kratos microservices with Redis locking for peak gate traffic reliability.',
  },
];

// Solutions data
export const solutionsData = [
  {
    icon: Building2,
    title: 'Commercial Complexes',
    description: 'Unified multi-gate entry control, tenant voucher validation, and VIP member lanes.',
    features: ['Multi-gate centralized control', 'Merchant voucher validation', 'VIP member access', 'Bay guidance integration'],
  },
  {
    icon: Users,
    title: 'Residential Communities',
    description: 'Resident permit management, visitor pass scheduling, and automated renewal alerts.',
    features: ['Resident bay management', 'Temporary visitor passes', 'Monthly renewal alerts', 'Shared bay scheduling'],
  },
  {
    icon: TrendingUp,
    title: 'Public & Airport Lots',
    description: 'Unattended 24/7 gate operations, digital invoicing, and live occupancy broadcasting.',
    features: ['Unattended gate operation', 'Digital receipt & invoicing', 'Real-time bay availability', 'Fleet & utilization reports'],
  },
] as const;

// Cases data
export const casesData = [
  {
    company: 'Metro Plaza Mall',
    industry: 'Commercial Retail',
    location: 'Chicago, IL',
    stats: [
      { label: 'Daily Vehicles', value: '3,200+' },
      { label: 'Parking Bays', value: '1,500' },
      { label: 'Throughput Gain', value: '45%' },
    ],
    quote: 'Smart Park unified all six entry lanes and cut peak exit queues by 45%, while making retailer parking validation effortless.',
    author: 'Marcus Bennett',
    position: 'Director of Property Operations',
  },
  {
    company: 'Oakridge Residences',
    industry: 'Residential Community',
    location: 'Austin, TX',
    stats: [
      { label: 'Households', value: '2,800' },
      { label: 'Parking Bays', value: '2,100' },
      { label: 'Satisfaction', value: '98%' },
    ],
    quote: 'Resident permits, guest passes, and monthly renewals are handled in one console—cutting front-desk admin work in half.',
    author: 'Priya Nair',
    position: 'Community Operations Lead',
  },
  {
    company: 'Northgate Terminal 3',
    industry: 'Airport Parking',
    location: 'Seattle, WA',
    stats: [
      { label: 'Daily Vehicles', value: '8,500+' },
      { label: 'Parking Bays', value: '5,000' },
      { label: 'Automation Rate', value: '95%' },
    ],
    quote: 'Unattended ANPR gates and instant digital receipts reduced our operating overhead by 60% across all terminal decks.',
    author: 'David Chen',
    position: 'VP of Parking Infrastructure',
  },
] as const;

// Pricing data
export const pricingData: Array<{
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}> = [
  {
    name: 'Starter',
    price: 'Free',
    period: '',
    description: 'Ideal for single-lot pilots and testing',
    features: [
      'Up to 1 parking facility',
      'Up to 2 gate lanes',
      'Standard hourly billing',
      '30-day event retention',
      'Community support',
    ],
    cta: 'Get Started',
    highlighted: false,
  },
  {
    name: 'Professional',
    price: '$149',
    period: '/mo',
    description: 'Built for growing multi-lane operations',
    features: [
      'Up to 5 parking facilities',
      'Unlimited gate lanes',
      'Custom tiered & VIP rules',
      '1-year event retention',
      'Mobile & QR payment sync',
      'Priority engineering support',
    ],
    highlighted: true,
    cta: 'Start Free Trial',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For municipal & multi-site operators',
    features: [
      'Unlimited facilities',
      'Custom hardware integrations',
      'Self-hosted / private cloud',
      'Unlimited audit retention',
      'Dedicated solutions engineer',
      '99.9% uptime SLA',
    ],
    cta: 'Contact Sales',
    highlighted: false,
  },
] as const;

// CTA Stats
export const ctaStats = [
  { value: '1,000+', label: 'Deployed Facilities' },
  { value: '500k+', label: 'Daily Transactions' },
  { value: '99.9%', label: 'System Uptime' },
] as const;

// Contact info
export const contactInfo = [
  { title: 'Business Hours', value: 'Mon – Fri, 9:00 AM – 6:00 PM EST' },
  { title: 'Technical Support', value: 'support@smartpark.io' },
  { title: 'Sales & Partnerships', value: 'sales@smartpark.io' },
] as const;

// Footer links
export const footerLinks = [
  {
    title: 'Product',
    links: ['Features', 'Pricing', 'Changelog', 'API Reference'],
  },
  {
    title: 'Support',
    links: ['Help Center', 'Documentation', 'Contact Us', 'Community'],
  },
  {
    title: 'Company',
    links: ['About', 'Careers', 'Privacy Policy', 'Terms of Service'],
  },
] as const;

// Dashboard stats
export const dashboardStats = [
  { label: "Today's Revenue", value: '$12,580', change: '+12%', positive: true, icon: DollarSign },
  { label: 'Entries Today', value: '1,234', change: '+5%', positive: true, icon: ArrowUpRight },
  { label: 'Exits Today', value: '1,189', change: '-2%', positive: false, icon: ArrowDownRight },
  { label: 'Online Devices', value: '48', change: '100%', positive: true, icon: Server },
] as const;

// Parking lots data
export const parkingLotsData = [
  { name: 'Metro Plaza Garage', address: '930 West Adams St, Chicago, IL', spaces: 500, used: 423 },
  { name: 'Oakridge East Deck', address: '420 Congress Ave, Austin, TX', spaces: 800, used: 654 },
  { name: 'Northgate Terminal 3', address: '17801 International Blvd, Seattle, WA', spaces: 2000, used: 1856 },
] as const;

// Vehicles data
export const vehiclesData = [
  { plate: 'IL-842KXP', type: 'Visitor', time: '10:23 AM', lot: 'Metro Plaza Garage', status: 'Parked' },
  { plate: 'TX-391MNR', type: 'Monthly Pass', time: '08:15 AM', lot: 'Oakridge East Deck', status: 'Parked' },
  { plate: 'WA-704BVD', type: 'Visitor', time: '02:30 PM', lot: 'Northgate Terminal 3', status: 'Exited' },
] as const;

// Orders data
export const ordersData = [
  { id: 'ORD-1001', plate: 'IL-842KXP', amount: '$15.00', method: 'Apple Pay', status: 'Completed' },
  { id: 'ORD-1002', plate: 'TX-391MNR', amount: '$8.00', method: 'Credit Card', status: 'Completed' },
  { id: 'ORD-1003', plate: 'WA-704BVD', amount: '$45.00', method: 'QR Checkout', status: 'Completed' },
] as const;

// Billing rules data
export const billingRulesData = [
  { name: 'Standard Hourly Rate', type: 'Hourly', rule: '$5.00 first hour, then $3.00 / hr', status: 'Active' },
  { name: 'Monthly Commuter Pass', type: 'Subscription', rule: '$300.00 / month, unlimited entry', status: 'Active' },
  { name: 'VIP Member Tier', type: 'Discount', rule: '20% off standard visitor rates', status: 'Active' },
] as const;

// Devices data
export const devicesData = [
  { name: 'Entry Barrier #1', type: 'Gate Controller', status: 'Online', location: 'Metro Plaza · Lane A' },
  { name: 'Exit Barrier #1', type: 'Gate Controller', status: 'Online', location: 'Metro Plaza · Lane B' },
  { name: 'ANPR Camera #1', type: 'LPR Camera', status: 'Online', location: 'Metro Plaza · Lane A' },
  { name: 'ANPR Camera #2', type: 'LPR Camera', status: 'Offline', location: 'Metro Plaza · Lane C' },
] as const;

// Users data
export const usersData = [
  { name: 'Jordan Lee', role: 'Admin', perms: 'Full System Access', status: 'Active' },
  { name: 'Elena Brooks', role: 'Operations', perms: 'Lots, Devices, Reports', status: 'Active' },
  { name: 'Samir Patel', role: 'Finance', perms: 'Orders, Billing, Exports', status: 'Active' },
] as const;

// Reports data
export const reportsStats = [
  { label: 'Monthly Revenue', value: '$358,420' },
  { label: 'Total Sessions', value: '28,456' },
  { label: 'Avg Bay Occupancy', value: '86%' },
] as const;

export const reportsChartData = [
  { month: 'Jan', value: 60 },
  { month: 'Feb', value: 75 },
  { month: 'Mar', value: 65 },
  { month: 'Apr', value: 85 },
  { month: 'May', value: 70 },
  { month: 'Jun', value: 90 },
] as const;
