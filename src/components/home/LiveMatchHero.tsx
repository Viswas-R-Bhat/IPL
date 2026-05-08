'use client';

import { useLiveMatch } from '@/hooks/useLiveMatch';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, MapPin } from 'lucide-react';
import { TEAMS } from '@/data/mockData';
import { TeamDisplayProps } from '@/data/componentTypes';

export function LiveMatchHero() {
  const { match } = useLiveMatch('m1');

  if (!match) return null;

  const homeTeam = TEAMS.find(t => t.id === match.homeTeamId);
  const awayTeam = TEAMS.find(t => t.id === match.awayTeamId);

  return (
    <section className="relative min-h-[60vh] flex items-center justify-center pt-24 px-6 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-5xl glass rounded-[40px] p-8 md:p-12 overflow-hidden border-primary/20"
      >
        <div className="flex items-center gap-2 mb-8">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] font-bold uppercase tracking-widest animate-pulse">
            <Activity size={12} /> Live Match
          </div>
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 text-muted-foreground text-[10px] font-bold uppercase tracking-widest">
            <MapPin size={12} /> {match.venue}
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          {/* Home Team */}
          <TeamDisplay team={homeTeam} score={match.scores?.home} />

          <div className="flex flex-col items-center">
            <div className="text-4xl font-display italic text-muted-foreground opacity-30">VS</div>
            <div className="mt-4 px-4 py-1 rounded bg-primary text-primary-foreground text-[10px] font-black uppercase tracking-tighter">
              Match 45
            </div>
          </div>

          {/* Away Team */}
          <TeamDisplay team={awayTeam} score={match.scores?.away} isRight />
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-muted-foreground italic">
            KKR need 42 runs in 10 balls. This is getting intense!
          </div>
          <button className="px-6 py-2 bg-white text-black text-xs font-bold uppercase tracking-widest rounded-full hover:bg-primary transition-colors">
            Go to Match Center
          </button>
        </div>
      </motion.div>
    </section>
  );
}

function TeamDisplay({ team, score, isRight }: TeamDisplayProps) {
  if (!team) return null;

  return (
    <div className={`flex items-center gap-6 ${isRight ? 'flex-row-reverse text-right' : ''}`}>
      <div className="w-24 h-24 md:w-32 md:h-32 bg-secondary rounded-3xl flex items-center justify-center p-4 border border-white/5">
         {/* Using initials for logo if image not available */}
         <span className="text-4xl font-display font-black" style={{ color: team.color }}>{team.shortName}</span>
      </div>
      <div>
        <h2 className="text-lg md:text-xl font-display mb-1">{team.name}</h2>
        <AnimatePresence mode="wait">
          <motion.div 
            key={score?.runs}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-6xl font-display font-black tracking-tighter"
          >
            {score?.runs}/{score?.wickets}
            <span className="text-sm font-sans font-medium text-muted-foreground ml-3">
              ({score?.overs} ov)
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
