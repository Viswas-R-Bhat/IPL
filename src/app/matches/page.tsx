'use client';

import { useLiveMatch } from '@/hooks/useLiveMatch';
import { Navbar } from '@/components/layout/Navbar';
import { TEAMS } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { CommentaryItemProps, ScoreRowProps } from '@/data/componentTypes';

export default function MatchCenter() {
  const { match } = useLiveMatch('m1');
  const homeTeam = TEAMS.find(t => t.id === match?.homeTeamId);
  const awayTeam = TEAMS.find(t => t.id === match?.awayTeamId);

  return (
    <main className="min-h-screen pb-24">
      <Navbar />
      
      <div className="pt-32 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-8">
            {/* Left Content: Commentary & Scorecard */}
            <div className="lg:col-span-8 flex-1 space-y-6">
                <div className="glass rounded-[40px] p-8 border-white/5">
                    <div className="flex justify-between items-start mb-12">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center font-display font-black text-2xl" style={{ color: homeTeam?.color }}>
                                {homeTeam?.shortName}
                            </div>
                            <div>
                                <div className="text-2xl font-display font-black leading-none">
                                    {match?.scores?.home.runs}/{match?.scores?.home.wickets}
                                </div>
                                <div className="text-xs text-muted-foreground uppercase font-bold tracking-widest">{match?.scores?.home.overs} Overs</div>
                            </div>
                        </div>

                        <div className="text-center">
                            <div className="px-3 py-1 rounded-full bg-red-500 text-[10px] font-black uppercase tracking-widest mb-2">LIVE</div>
                            <div className="text-sm font-display italic text-muted-foreground">vs</div>
                        </div>

                        <div className="flex items-center gap-4 text-right">
                            <div>
                                <div className="text-2xl font-display font-black leading-none text-muted-foreground">
                                    Yet to bat
                                </div>
                                <div className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Innings 2</div>
                            </div>
                            <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center font-display font-black text-2xl" style={{ color: awayTeam?.color }}>
                                {awayTeam?.shortName}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Live Commentary</h3>
                        <div className="space-y-6">
                            <CommentaryItem over="18.2" event="FOUR" text="Narine hammers it through extra cover. What a shot! The crowd is going wild at the Eden Gardens." />
                            <CommentaryItem over="18.1" event="1 RUN" text="Pushed to long off for a single. Narine keeps the strike." />
                            <CommentaryItem over="17.6" event="SIX" text="BOOM! Over the bowler's head. That's a massive hit from Shreyas Iyer." isWicket={false} isSix />
                            <CommentaryItem over="17.5" event="WICKET" text="OUT! Bowled him. Bumrah gets the breakthrough. The yorker worked perfectly." isWicket />
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Content: Sidebar Info */}
            <div className="lg:w-96 space-y-6">
                <div className="glass rounded-[32px] p-6 border-white/5">
                    <h3 className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-6">Key Stats</h3>
                    <div className="space-y-4">
                        <ScoreRow label="Batting" player="Sunil Narine" value="84 (32)" />
                        <ScoreRow label="Batting" player="Shreyas Iyer" value="45* (28)" />
                        <div className="h-px bg-white/5 my-4" />
                        <ScoreRow label="Bowling" player="Jasprit Bumrah" value="2/24 (4)" />
                        <ScoreRow label="Bowling" player="Gerald Coetzee" value="1/42 (3.2)" />
                    </div>
                </div>

                <div className="glass rounded-[32px] p-6 border-white/5 bg-primary/5">
                    <h3 className="text-xs font-black uppercase tracking-widest text-primary mb-4">Win Predictor</h3>
                    <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-bold">{homeTeam?.shortName}</span>
                        <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden flex">
                            <div className="h-full bg-primary" style={{ width: '72%' }} />
                            <div className="h-full bg-accent" style={{ width: '28%' }} />
                        </div>
                        <span className="text-xs font-bold">{awayTeam?.shortName}</span>
                    </div>
                    <div className="flex justify-between text-[10px] font-black uppercase">
                        <span>72%</span>
                        <span>28%</span>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </main>
  );
}

function CommentaryItem({ over, event, text, isWicket, isSix }: CommentaryItemProps) {
    return (
        <div className="flex gap-6 items-start group">
            <div className="w-12 text-xs font-black text-muted-foreground pt-1">{over}</div>
            <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                    <span className={cn(
                        "text-[10px] font-black px-2 py-0.5 rounded",
                        isWicket ? "bg-red-500 text-white" : 
                        isSix ? "bg-primary text-black" : "bg-white/10 text-white"
                    )}>
                        {event}
                    </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed group-hover:text-white transition-colors">
                    {text}
                </p>
            </div>
        </div>
    );
}

function ScoreRow({ label, player, value }: ScoreRowProps) {
    return (
        <div className="flex justify-between items-center">
            <div>
                <div className="text-[10px] font-bold text-muted-foreground uppercase mb-0.5">{label}</div>
                <div className="text-sm font-bold">{player}</div>
            </div>
            <div className="text-sm font-black font-display">{value}</div>
        </div>
    );
}
