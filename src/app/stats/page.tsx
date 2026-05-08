'use client';

import { Navbar } from '@/components/layout/Navbar';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { TEAMS } from '@/data/mockData';
import { StatCardProps } from '@/data/componentTypes';

const playerPerformanceData = [
  { match: 'M1', runs: 45, strikeRate: 140 },
  { match: 'M2', runs: 82, strikeRate: 165 },
  { match: 'M3', runs: 12, strikeRate: 90 },
  { match: 'M4', runs: 110, strikeRate: 185 },
  { match: 'M5', runs: 67, strikeRate: 150 },
  { match: 'M6', runs: 34, strikeRate: 120 },
];

export default function StatsPage() {
  return (
    <main className="min-h-screen pb-24">
      <Navbar />
      
      <div className="pt-32 px-6 max-w-7xl mx-auto">
        <div className="mb-16">
            <div className="flex items-center gap-2 text-primary text-[10px] font-bold uppercase tracking-widest mb-2">
                Data Visualizer
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-black tracking-tighter uppercase">
                Insights & <span className="text-primary italic">Statistics</span>
            </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-8">
                {/* Performance Chart */}
                <div className="glass rounded-[40px] p-8 border-white/5">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-xl font-display">Batting Performance</h3>
                            <p className="text-sm text-muted-foreground">Virat Kohli - Last 6 Matches</p>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-primary" />
                                <span className="text-[10px] font-bold uppercase text-muted-foreground">Runs</span>
                            </div>
                        </div>
                    </div>
                    
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={playerPerformanceData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                                <XAxis 
                                    dataKey="match" 
                                    stroke="#ffffff40" 
                                    fontSize={10} 
                                    tickLine={false} 
                                    axisLine={false}
                                    dy={10}
                                />
                                <YAxis 
                                    stroke="#ffffff40" 
                                    fontSize={10} 
                                    tickLine={false} 
                                    axisLine={false}
                                    dx={-10}
                                />
                                <Tooltip 
                                    contentStyle={{ backgroundColor: '#111', border: '1px solid #ffffff10', borderRadius: '12px' }}
                                    itemStyle={{ color: '#CCFF00', fontSize: '12px' }}
                                />
                                <Line 
                                    type="monotone" 
                                    dataKey="runs" 
                                    stroke="#CCFF00" 
                                    strokeWidth={4} 
                                    dot={{ fill: '#CCFF00', strokeWidth: 2, r: 4 }}
                                    activeDot={{ r: 8, strokeWidth: 0 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <StatCard title="Orange Cap" player="Virat Kohli" value="634" team="RCB" color="#EC1C24" />
                    <StatCard title="Purple Cap" player="Jasprit Bumrah" value="18" team="MI" color="#004BA0" />
                </div>
            </div>

            <div className="lg:col-span-4 space-y-8">
                <div className="glass rounded-[32px] p-6 border-white/5">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-6">Team Comparison</h3>
                    <div className="h-[400px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={TEAMS.slice(0, 6)}>
                                <XAxis dataKey="shortName" stroke="#ffffff40" fontSize={10} axisLine={false} tickLine={false} />
                                <Tooltip 
                                     cursor={{fill: 'transparent'}}
                                     contentStyle={{ backgroundColor: '#111', border: '1px solid #ffffff10', borderRadius: '12px' }}
                                />
                                <Bar dataKey="points" radius={[4, 4, 0, 0]}>
                                    {TEAMS.slice(0, 6).map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.8} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </main>
  );
}

function StatCard({ title, player, value, team, color }: StatCardProps) {
    return (
        <div className="glass rounded-3xl p-6 border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <div className="text-4xl font-display font-black" style={{ color }}>{team}</div>
            </div>
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-4">{title}</div>
            <div className="text-2xl font-display mb-1">{player}</div>
            <div className="text-5xl font-display font-black text-primary">{value}</div>
            <div className="mt-4 flex items-center gap-2">
                <div className="w-8 h-1 rounded-full" style={{ backgroundColor: color }} />
                <span className="text-[10px] font-bold text-muted-foreground uppercase">{team}</span>
            </div>
        </div>
    );
}
