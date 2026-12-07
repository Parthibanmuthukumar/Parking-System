import Link from 'next/link';
import { ArrowRight, Play, Layers, ChevronRight } from 'lucide-react';
import { techStack } from '@/lib/constants';

/**
 * HeroSection - Clean enterprise landing header
 */
export function HeroSection() {
  return (
    <section className="pt-28 pb-14 px-4 sm:px-6 lg:px-8 bg-slate-50/80 dark:bg-[#0b0f17] border-b border-slate-200 dark:border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto relative">
        <div className="flex justify-center mb-7">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900 text-xs font-medium border border-slate-200 dark:border-slate-800 shadow-xs text-slate-700 dark:text-slate-300">
            <Layers className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>Enterprise Microservices Parking Platform</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          </div>
        </div>

        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
            Intelligent Parking Operations
            <br />
            <span className="text-blue-600 dark:text-blue-400">Built for Scale</span>
          </h1>
          <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            A Go and Kratos microservices parking management platform—automating license plate recognition, dynamic fee calculation, contactless checkout, and hardware control.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-3.5 justify-center">
            <Link href="#dashboard">
              <button className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold btn-primary rounded-lg text-white">
                <Play className="w-4 h-4" />
                Interactive Console
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </Link>
            <Link href="#contact">
              <button className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                Request Demo
              </button>
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
