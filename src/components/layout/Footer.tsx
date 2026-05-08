import { TEAMS } from "@/data/mockData";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/5 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2">
            <div className="font-display text-2xl font-black italic text-primary mb-4">IPL UNIVERSE</div>
            <p className="text-muted-foreground text-xs max-w-sm leading-relaxed uppercase font-bold tracking-wider">
              The definitive source for IPL statistics, live updates, and playoff simulations. Built for the next generation of cricket fans.
            </p>
          </div>
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4">Quick Links</h4>
            <ul className="space-y-2 text-xs font-bold text-muted-foreground">
              <li className="hover:text-primary transition-colors cursor-pointer">Live Scores</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Points Table</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Stats Center</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Playoff Simulator</li>
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4">Teams</h4>
            <div className="grid grid-cols-2 gap-2 text-xs font-bold text-muted-foreground">
              {TEAMS.slice(0, 10).map(t => (
                <div key={t.id} className="hover:text-primary transition-colors cursor-pointer">{t.shortName}</div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-4">
          <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">
            © 2024 IPL UNIVERSE. NOT AFFILIATED WITH BCCI/IPL.
          </div>
          <div className="flex gap-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
            <span className="hover:text-white cursor-pointer transition-colors">Twitter</span>
            <span className="hover:text-white cursor-pointer transition-colors">Instagram</span>
            <span className="hover:text-white cursor-pointer transition-colors">Discord</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
