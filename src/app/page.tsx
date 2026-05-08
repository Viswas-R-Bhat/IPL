import { Navbar } from '@/components/layout/Navbar';
import { LiveMatchHero } from '@/components/home/LiveMatchHero';
import { QuickPointsTable } from '@/components/home/QuickPointsTable';
import { Activity, Star, Users } from 'lucide-react';
import { FeaturedCardProps } from '@/data/componentTypes';

export default function Home() {
  return (
    <main className="min-h-screen pb-24">
      <Navbar />
      
      <LiveMatchHero />

      <section className="max-w-7xl mx-auto px-6 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          {/* Trending News/Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FeaturedCard 
              title="Virat Kohli&apos;s Masterclass in Bengaluru" 
              category="Match Report"
              image="https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=2067&auto=format&fit=crop"
              icon={<Activity size={16} />}
            />
            <FeaturedCard 
              title="Auction Insights: The Rise of Young Talent" 
              category="Analysis"
              image="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1910&auto=format&fit=crop"
              icon={<Star size={16} />}
              color="text-primary"
            />
          </div>

          <div className="glass rounded-[40px] p-8 min-h-[400px] border-white/5 overflow-hidden relative">
             <div className="absolute top-0 right-0 p-8">
                <Users size={120} className="text-white/5 -rotate-12" />
             </div>
             <h3 className="text-2xl font-display mb-4">Player of the Week</h3>
             <div className="flex flex-col md:flex-row items-end gap-8">
                <div className="flex-1">
                   <div className="text-7xl font-display font-black text-primary italic leading-none mb-4">SUNIL<br/>NARINE</div>
                   <p className="text-muted-foreground text-sm max-w-sm">
                      A phenomenal all-round performance with both bat and ball, securing KKR&apos;s dominance in the tournament.
                   </p>
                </div>
                <div className="flex gap-12">
                   <div>
                      <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">Runs</div>
                      <div className="text-3xl font-display font-black">284</div>
                   </div>
                   <div>
                      <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">Wickets</div>
                      <div className="text-3xl font-display font-black">12</div>
                   </div>
                </div>
             </div>
          </div>
        </div>

        <div className="lg:col-span-4">
          <QuickPointsTable />
        </div>
      </section>
    </main>
  );
}

function FeaturedCard({ title, category, image, icon, color = "text-white" }: FeaturedCardProps) {
  return (
    <div className="group relative aspect-[4/5] rounded-[32px] overflow-hidden border border-white/5 cursor-pointer">
      <img 
        src={image} 
        alt={title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
      
      <div className="absolute inset-0 p-8 flex flex-col justify-end">
        <div className={`flex items-center gap-2 mb-3 text-[10px] font-bold uppercase tracking-[0.2em] ${color}`}>
          {icon} {category}
        </div>
        <h3 className="text-xl font-display leading-tight group-hover:text-primary transition-colors">
          {title}
        </h3>
      </div>
    </div>
  );
}
