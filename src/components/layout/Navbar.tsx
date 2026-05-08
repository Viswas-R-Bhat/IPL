'use client';

import { motion } from 'framer-motion';
import { Trophy, Calendar, BarChart2, Zap, Search, Menu } from 'lucide-react';
import Link from 'next/link';

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass rounded-2xl px-6 py-3">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Trophy className="text-primary-foreground w-6 h-6" />
          </div>
          <span className="font-display text-xl font-bold tracking-tighter">IPL UNIVERSE</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <NavLink href="/matches" icon={<Calendar size={18} />} label="Matches" />
          <NavLink href="/stats" icon={<BarChart2 size={18} />} label="Stats" />
          <NavLink href="/simulator" icon={<Zap size={18} />} label="Simulator" />
          <NavLink href="/archives" icon={<Search size={18} />} label="Archives" />
        </div>

        <button className="md:hidden p-2 text-white">
          <Menu />
        </button>
      </div>
    </nav>
  );
}

function NavLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link href={href} className="group flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
      <span className="group-hover:scale-110 transition-transform">{icon}</span>
      <span className="uppercase tracking-widest text-[10px]">{label}</span>
    </Link>
  );
}
