'use client';

import { useState, useMemo } from 'react';
import { TEAMS, MOCK_MATCHES } from '@/data/mockData';
import { Navbar } from '@/components/layout/Navbar';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, RotateCcw, Save, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Match, Team } from '@/data/types';

export default function SimulatorPage() {
  const [teams, setTeams] = useState<Team[]>(TEAMS);
  const [predictions, setPredictions] = useState<Record<string, string>>({});

  const remainingMatches = MOCK_MATCHES.filter(m => m.status === 'upcoming');

  const handlePredict = (matchId: string, winnerId: string) => {
    const prevWinner = predictions[matchId];
    if (prevWinner === winnerId) return;

    setPredictions(prev => ({ ...prev, [matchId]: winnerId }));

    setTeams(currentTeams => {
        return currentTeams.map(t => {
            let points = t.points;
            let won = t.won;
            let lost = t.lost;

            // Remove points from previous winner if existed
            if (prevWinner === t.id) {
                points -= 2;
                won -= 1;
            } else if (prevWinner && prevWinner !== t.id && (t.id === remainingMatches.find(m => m.id === matchId)?.homeTeamId || t.id === remainingMatches.find(m => m.id === matchId)?.awayTeamId)) {
                lost -= 1;
            }

            // Add points to new winner
            if (winnerId === t.id) {
                points += 2;
                won += 1;
            } else if (winnerId !== t.id && (t.id === remainingMatches.find(m => m.id === matchId)?.homeTeamId || t.id === remainingMatches.find(m => m.id === matchId)?.awayTeamId)) {
                lost += 1;
            }

            return { ...t, points, won, lost };
        });
    });
  };

  const sortedTeams = useMemo(() => {
    return [...teams].sort((a, b) => b.points - a.points || b.nrr - a.nrr);
  }, [teams]);

  // Simple heuristic for playoff chance: (Points / RequiredPoints) * 100
  const getPlayoffChance = (team: Team) => {
    const target = 16;
    if (team.points >= target) return 100;
    const chance = (team.points / target) * 100;
    return Math.min(99, Math.round(chance));
  };

  return (
    <main className="min-h-screen pb-24">
      <Navbar />
      
      <div className="pt-32 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
                <div className="flex items-center gap-2 text-primary text-[10px] font-bold uppercase tracking-widest mb-2">
                    <Zap size={14} fill="currentColor" /> Playoff Predictor
                </div>
                <h1 className="text-4xl md:text-6xl font-display font-black tracking-tighter">
                    TABLE <span className="text-primary italic">SIMULATOR</span>
                </h1>
            </div>
            
            <div className="flex gap-4">
                <button 
                  onClick={() => { setTeams(TEAMS); setPredictions({}); }}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-colors"
                >
                    <RotateCcw size={16} /> Reset
                </button>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Remaining Fixtures</h3>
                    <span className="text-[10px] bg-white/5 px-2 py-1 rounded text-muted-foreground">{remainingMatches.length} Matches Left</span>
                </div>
                {remainingMatches.map((match) => (
                    <PredictionCard 
                        key={match.id} 
                        match={match} 
                        prediction={predictions[match.id]}
                        onPredict={(winnerId: string) => handlePredict(match.id, winnerId)}
                    />
                ))}
            </div>

            <div className="lg:col-span-5">
                <div className="sticky top-32">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-6">Live Standings</h3>
                    <div className="glass rounded-[32px] overflow-hidden border-white/5">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-white/5 text-[10px] font-black uppercase text-muted-foreground">
                                    <th className="px-6 py-4">POS</th>
                                    <th className="px-6 py-4">TEAM</th>
                                    <th className="px-6 py-4 text-center">PTS</th>
                                    <th className="px-6 py-4 text-right">CHANCE</th>
                                </tr>
                            </thead>
                            <tbody>
                                <AnimatePresence mode="popLayout">
                                    {sortedTeams.map((team, index) => {
                                        const chance = getPlayoffChance(team);
                                        return (
                                            <motion.tr 
                                                layout
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                key={team.id} 
                                                className={cn(
                                                    "border-b border-white/5 group transition-colors",
                                                    index < 4 ? "bg-primary/5" : "hover:bg-white/5"
                                                )}
                                            >
                                                <td className="px-6 py-4">
                                                    <span className={cn(
                                                        "text-xs font-black",
                                                        index < 4 ? "text-primary" : "text-muted-foreground"
                                                    )}>
                                                        {index + 1}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-1.5 h-6 rounded-full" style={{ backgroundColor: team.color }} />
                                                        <span className="text-sm font-bold">{team.shortName}</span>
                                                        {chance === 100 && <ShieldCheck size={14} className="text-primary" />}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-center">
                                                    <span className={cn(
                                                        "text-sm font-black",
                                                        index < 4 ? "text-primary" : ""
                                                    )}>
                                                        {team.points}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="text-[10px] font-black italic text-primary">{chance}%</div>
                                                    <div className="w-12 h-1 bg-white/5 ml-auto rounded-full overflow-hidden mt-1">
                                                        <div className="h-full bg-primary" style={{ width: `${chance}%` }} />
                                                    </div>
                                                </td>
                                            </motion.tr>
                                        );
                                    })}
                                </AnimatePresence>
                            </tbody>
                        </table>
                    </div>
                    <div className="mt-6 p-6 glass rounded-[32px] border-primary/20 bg-primary/5">
                        <p className="text-[10px] text-muted-foreground leading-relaxed uppercase font-bold tracking-wider">
                            Top 4 teams qualify for playoffs. Simulator uses a 16-point safety threshold for calculations.
                        </p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </main>
  );
}

interface PredictionCardProps {
    match: Match;
    prediction?: string;
    onPredict: (winnerId: string) => void;
}

function PredictionCard({ match, prediction, onPredict }: PredictionCardProps) {
    const homeTeam = TEAMS.find(t => t.id === match.homeTeamId);
    const awayTeam = TEAMS.find(t => t.id === match.awayTeamId);

    return (
        <div className="glass rounded-3xl p-6 border-white/5 flex items-center justify-between group hover:border-white/10 transition-colors">
            <div className="flex items-center gap-4 md:gap-8 flex-1">
                <button 
                  onClick={() => homeTeam && onPredict(homeTeam.id)}
                  className={cn(
                    "flex flex-col items-center gap-2 p-4 rounded-2xl transition-all border-2 w-24 md:w-28",
                    prediction === homeTeam?.id ? "bg-primary/10 border-primary shadow-[0_0_20px_rgba(204,255,0,0.2)]" : "border-transparent hover:bg-white/5"
                  )}
                >
                    <div className="text-2xl md:text-3xl font-display font-black" style={{ color: homeTeam?.color }}>{homeTeam?.shortName}</div>
                    <div className="text-[10px] font-black uppercase text-muted-foreground">Win</div>
                </button>

                <div className="text-muted-foreground font-display italic text-xs font-black opacity-20">VS</div>

                <button 
                  onClick={() => awayTeam && onPredict(awayTeam.id)}
                  className={cn(
                    "flex flex-col items-center gap-2 p-4 rounded-2xl transition-all border-2 w-24 md:w-28",
                    prediction === awayTeam?.id ? "bg-primary/10 border-primary shadow-[0_0_20px_rgba(204,255,0,0.2)]" : "border-transparent hover:bg-white/5"
                  )}
                >
                    <div className="text-2xl md:text-3xl font-display font-black" style={{ color: awayTeam?.color }}>{awayTeam?.shortName}</div>
                    <div className="text-[10px] font-black uppercase text-muted-foreground">Win</div>
                </button>
            </div>

            <div className="text-right border-l border-white/5 pl-8 hidden md:block">
                <div className="text-[10px] font-bold uppercase text-muted-foreground mb-1 tracking-widest">Venue</div>
                <div className="text-xs font-bold font-display">{match.venue.split(',')[0]}</div>
                <div className="mt-3 inline-block px-2 py-0.5 rounded bg-white/5 text-[8px] font-black uppercase tracking-tighter">Match 46</div>
            </div>
        </div>
    );
}
