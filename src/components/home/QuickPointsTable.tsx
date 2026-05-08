import { TEAMS } from '@/data/mockData';
import { TrendingUp, TrendingDown } from 'lucide-react';

export function QuickPointsTable() {
  const sortedTeams = [...TEAMS].sort((a, b) => b.points - a.points || b.nrr - a.nrr);

  return (
    <div className="glass rounded-3xl p-6 border-white/5">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm tracking-widest text-muted-foreground">POINTS TABLE</h3>
        <button className="text-[10px] uppercase font-bold text-primary">View Full</button>
      </div>

      <div className="space-y-4">
        {sortedTeams.slice(0, 5).map((team, index) => (
          <div key={team.id} className="flex items-center justify-between group cursor-default">
            <div className="flex items-center gap-4">
              <span className={`text-[10px] font-bold w-4 ${index < 4 ? 'text-primary' : 'text-muted-foreground'}`}>
                {index + 1}
              </span>
              <div 
                className="w-1 h-8 rounded-full" 
                style={{ backgroundColor: team.color }}
              />
              <div>
                <div className="text-sm font-bold tracking-tight">{team.shortName}</div>
                <div className="text-[10px] text-muted-foreground uppercase">{team.won}W - {team.lost}L</div>
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-sm font-black">{team.points} PTS</div>
              <div className={`text-[10px] flex items-center gap-1 justify-end ${team.nrr >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {team.nrr >= 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                {team.nrr.toFixed(3)}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-white/5">
        <div className="p-4 rounded-2xl bg-primary/5 border border-primary/10">
          <div className="text-[10px] font-bold text-primary uppercase mb-1">Playoff Probabilities</div>
          <div className="flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-primary w-[85%]" />
            </div>
            <span className="text-xs font-bold italic">KKR 99%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
