/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Layers, Cpu, Code, Palette, Building2, Wrench } from 'lucide-react';

const categoryTabs = [
  { label: 'Semua', icon: Layers },
  { label: 'Teknik', icon: Cpu },
  { label: 'Desain', icon: Palette },
  { label: 'Coding', icon: Code },
  { label: 'Bisnis', icon: Building2 },
  { label: 'Vokasi', icon: Wrench }
];

interface FilterTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function FilterTabs({ activeTab, onTabChange }: FilterTabsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex flex-wrap justify-center gap-2.5 sm:gap-3.5 mb-12"
    >
      {categoryTabs.map((currTab) => {
        const Icon = currTab.icon;
        const isActive = activeTab === currTab.label;

        return (
          <button
            type="button"
            key={currTab.label}
            onClick={() => onTabChange(currTab.label)}
            className={`filter-pill flex items-center gap-2 cursor-pointer ${
              isActive ? 'active' : ''
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            <span>{currTab.label}</span>
          </button>
        );
      })}
    </motion.div>
  );
}
