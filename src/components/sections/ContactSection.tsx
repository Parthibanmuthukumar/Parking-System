"use client";

import { useState } from 'react';
import { Clock, Mail, MessageSquare, CheckCircle2 } from 'lucide-react';
import { Card, Input, Button } from '@/components/ui';
import { contactInfo } from '@/lib/constants';

/**
 * ContactSection - Contact details and inquiry form
 */
export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Contact
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Get in Touch
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Questions about deployment, hardware compatibility, or licensing? Reach out to our team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
          <div className="flex flex-col justify-center space-y-5">
            {contactInfo.map((item, index) => {
              const icons = [Clock, Mail, MessageSquare];
              const Icon = icons[index];
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-4 p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900/60 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-slate-900 dark:text-white">
                      {item.title}
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">{item.value}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <Card className="p-7">
            {submitted ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-11 h-11 rounded-full bg-emerald-50 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Inquiry Received</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm mx-auto">
                  Thanks for reaching out. Our team will follow up within one business day.
                </p>
                <Button variant="secondary" size="sm" onClick={() => setSubmitted(false)}>
                  Send another message
                </Button>
              </div>
            ) : (
              <form className="space-y-5" onSubmit={handleSubmit}>
                <Input
                  label="Name"
                  placeholder="Enter your name"
                  required
                />
                <Input
                  label="Work Email"
                  type="email"
                  placeholder="you@company.com"
                  required
                />
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none resize-none transition-colors"
                    placeholder="Tell us about your parking facility or integration needs..."
                  />
                </div>
                <Button type="submit" variant="primary" className="w-full py-2.5 text-sm font-semibold rounded-lg">
                  Send Message
                </Button>
              </form>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
}
