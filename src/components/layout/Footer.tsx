"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button, Modal } from '@/components/ui';
import { footerLinks } from '@/lib/constants';

const ANCHOR_MAP: Record<string, string> = {
  Features: '#features',
  Pricing: '#pricing',
  'Contact Us': '#contact',
};

const DOC_MODALS: Record<string, { title: string; body: string }> = {
  Changelog: {
    title: 'Platform Changelog',
    body: 'Latest release introduces dynamic multi-tier tariff rules, real-time ANPR camera health alerts, and CSV billing reconciliation.',
  },
  'API Reference': {
    title: 'API Reference Overview',
    body: 'Smart Park exposes REST and gRPC endpoints across Gateway (8000), Vehicle (8001), Billing (8002), Payment (8003), and Admin (8004) services.',
  },
  'Help Center': {
    title: 'Help Center',
    body: 'For barrier hardware calibration, ANPR camera setup, or billing rule configuration, contact support@smartpark.io during business hours.',
  },
  Documentation: {
    title: 'System Architecture Documentation',
    body: 'Microservices run on Go + Kratos with PostgreSQL 15 persistence, Redis distributed locks, and Etcd service discovery.',
  },
  Community: {
    title: 'Operator Community',
    body: 'Connect with facility managers and systems integrators deploying Smart Park across commercial, residential, and transit garages.',
  },
  About: {
    title: 'About Smart Park',
    body: 'Smart Park builds reliable, high-concurrency parking management software designed for modern gate hardware and contactless payments.',
  },
  Careers: {
    title: 'Careers',
    body: 'We hire distributed systems engineers, embedded hardware integrators, and product designers. Reach out at sales@smartpark.io.',
  },
  'Privacy Policy': {
    title: 'Privacy Policy',
    body: 'Vehicle entry logs and payment records are encrypted in transit and stored with configurable retention windows and role-based access controls.',
  },
  'Terms of Service': {
    title: 'Terms of Service',
    body: 'Use of the Smart Park platform is governed by your facility service agreement, uptime SLA commitments, and local data compliance laws.',
  },
};

/**
 * Footer component with working section anchors and documentation dialogs
 */
export function Footer() {
  const currentYear = new Date().getFullYear();
  const [activeDoc, setActiveDoc] = useState<string | null>(null);
  const modalInfo = activeDoc ? DOC_MODALS[activeDoc] : null;

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 py-12 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-[#090d14]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Image
                src="/logo-icon.svg"
                alt="Smart Park"
                width={30}
                height={30}
                className="rounded-lg"
              />
              <span className="text-lg font-bold text-slate-900 dark:text-white">Smart Park</span>
            </Link>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Enterprise parking operations platform built on Go and Kratos microservices.
            </p>
          </div>

          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="text-slate-900 dark:text-white font-semibold mb-4 text-sm">{section.title}</h4>
              <ul className="space-y-2 text-sm">
                {section.links.map((link) => {
                  const anchor = ANCHOR_MAP[link];
                  return (
                    <li key={link}>
                      {anchor ? (
                        <Link
                          href={anchor}
                          className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                        >
                          {link}
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setActiveDoc(link)}
                          className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left"
                        >
                          {link}
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-200 dark:border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            &copy; {currentYear} Smart Park. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-slate-500 dark:text-slate-400">
            <Link href="#features" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              Features
            </Link>
            <Link href="#pricing" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              Pricing
            </Link>
            <Link href="#contact" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>

      <Modal
        open={Boolean(modalInfo)}
        onClose={() => setActiveDoc(null)}
        title={modalInfo?.title ?? ''}
        footer={
          <Button type="button" size="sm" onClick={() => setActiveDoc(null)}>
            Close
          </Button>
        }
      >
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {modalInfo?.body}
        </p>
      </Modal>
    </footer>
  );
}
