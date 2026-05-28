/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

const partners = [
  'SMK Telkom Malang',
  'SMK Negeri 1 Jakarta',
  'SMA Labschool Jakarta',
  'Institut Teknologi Bandung',
  'Universitas Gadjah Mada',
  'SMK Telkom Bandung',
  'SMK Negeri 2 Surabaya',
  'Dicoding Indonesia',
  'Binar Academy',
  'Ruangguru',
  'Prakerja'
];

export default function MarqueePartners() {
  const items = [...partners, ...partners];

  return (
    <section id="marquee-schools" className="py-12 bg-dark-950 border-y border-slate-900 overflow-hidden relative">
      <div className="absolute inset-y-0 left-0 w-24 sm:w-40 bg-gradient-to-r from-dark-950 to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-24 sm:w-40 bg-gradient-to-l from-dark-950 to-transparent z-10" />

      <div className="max-w-7xl mx-auto px-4 mb-4 text-center">
        <p className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">
          DIKEMBANGKAN & DIDUKUNG OLEH INSTITUSI TERKEMUDA
        </p>
      </div>

      <div className="relative flex overflow-x-hidden">
        <motion.div
          className="flex whitespace-nowrap gap-16 text-slate-400 font-display font-bold"
          animate={{ x: [0, -1920] }}
          transition={{
            repeat: Infinity,
            duration: 35,
            ease: 'linear'
          }}
        >
          {items.map((name, i) => (
            <span
              key={i}
              className="text-lg sm:text-2xl font-bold tracking-tight text-slate-600 hover:text-sky-400 transition-colors cursor-default select-none"
            >
              • {name}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
