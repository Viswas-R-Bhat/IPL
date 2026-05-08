'use client';

import { Navbar } from '@/components/layout/Navbar';
import { Trophy, Users, History, Gavel } from 'lucide-react';
import { ArchiveFeatureCardProps } from '@/data/componentTypes';

const seasons = [2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014, 2013, 2012, 2011, 2010, 2009, 2008];

export default function ArchivesPage() {
  return (
    <main className="min-h-screen pb-24">
      <Navbar />
      
      <div className="pt-32 px-6 max-w-7xl mx-auto">
        <div className="mb-16">
            <div className="flex items-center gap-2 text-primary text-[10px] font-bold uppercase tracking-widest mb-2">
                Historical Records
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-black tracking-tighter uppercase">
                IPL <span className="text-primary italic">Archives</span>
            </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <ArchiveFeatureCard icon={<Trophy />} title="Champions" desc="Every season winner since 2008" />
            <ArchiveFeatureCard icon={<Users />} title="Legends" desc="Hall of fame and retired icons" />
            <ArchiveFeatureCard icon={<History />} title="Record Books" desc="Highest scores, most wickets, etc." />
            <ArchiveFeatureCard icon={<Gavel />} title="Auction History" desc="Price trends and biggest buys" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {seasons.map((year) => (
                <button 
                  key={year}
                  className="group relative aspect-square glass rounded-3xl p-6 border-white/5 flex flex-col items-center justify-center hover:border-primary/30 transition-all overflow-hidden"
                >
                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors" />
                    <div className="text-sm font-bold text-muted-foreground uppercase mb-1">Season</div>
                    <div className="text-3xl font-display font-black group-hover:text-primary transition-colors">{year}</div>
                </button>
            ))}
        </div>
      </div>
    </main>
  );
}

function ArchiveFeatureCard({ icon, title, desc }: ArchiveFeatureCardProps) {
    return (
        <div className="glass rounded-[32px] p-8 border-white/5 hover:bg-white/5 transition-colors cursor-pointer group">
            <div className="w-12 h-12 bg-secondary rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                {icon}
            </div>
            <h3 className="text-xl font-display mb-2">{title}</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
        </div>
    );
}
