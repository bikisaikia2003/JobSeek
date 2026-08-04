import { 
  LayoutDashboard, Map, Compass, TrendingUp, 
  MoreHorizontal, Bell, Search, User,
  CheckCircle2, AlertCircle, ArrowRight
} from 'lucide-react';

export default function HomeDashboardPreview() {
  const darkMode = true;
  
  // Theme-aware colors
  const bgBase = 'bg-background';
  const bgCard = 'bg-card';
  const borderColor = 'border-border';
  const textPrimary = 'text-foreground';
  const textSecondary = 'text-muted-foreground';

  return (
    <div className={`w-full aspect-[16/10] flex flex-col ${bgBase} font-sans text-xs sm:text-sm select-none`}>
      {/* Fake App Header */}
      <div className={`h-12 border-b ${borderColor} flex items-center justify-between px-4 bg-opacity-50 backdrop-blur-sm`}>
        <div className="flex items-center gap-4 w-1/3">
          <div className="flex gap-1.5">
             <div className="w-2.5 h-2.5 rounded-full bg-slate-300/50" />
             <div className="w-2.5 h-2.5 rounded-full bg-slate-300/50" />
             <div className="w-2.5 h-2.5 rounded-full bg-slate-300/50" />
          </div>
        </div>
        <div className={`w-1/3 flex justify-center`}>
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-md ${'bg-muted'} w-full max-w-[200px]`}>
            <Search className="w-3.5 h-3.5 text-slate-400" />
            <div className="h-1.5 w-16 bg-slate-400/20 rounded-full" />
          </div>
        </div>
        <div className="flex items-center justify-end gap-3 w-1/3">
          <Bell className="w-4 h-4 text-slate-400" />
          <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-blue-500 to-emerald-500" />
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Fake Sidebar */}
        <div className={`w-14 border-r ${borderColor} flex flex-col items-center py-4 gap-6`}>
          {[LayoutDashboard, Map, Compass, TrendingUp].map((Icon, i) => (
            <div key={i} className={`p-2 rounded-lg ${i === 0 ? 'bg-blue-500/10 text-blue-500' : 'text-slate-400'}`}>
              <Icon className="w-5 h-5" />
            </div>
          ))}
        </div>

        {/* Main Dashboard Area */}
        <div className="flex-1 p-6 overflow-hidden relative">
          
          <div className="grid grid-cols-12 gap-6 h-full">
            
            {/* Left Column: Skill Analysis */}
            <div className="col-span-12 md:col-span-8 flex flex-col gap-6">
              
              {/* Header Card */}
              <div className={`p-5 rounded-xl border ${borderColor} ${bgCard}`}>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <div className={`text-[10px] font-bold tracking-wider uppercase text-blue-500 mb-1`}>Current Goal</div>
                    <h2 className={`text-xl font-bold ${textPrimary}`}>Senior Product Manager</h2>
                  </div>
                  <div className={`px-3 py-1 rounded-full ${darkMode ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-100 text-emerald-700'} text-xs font-bold`}>
                    82% Match
                  </div>
                </div>

                {/* Skill Graph Visualization */}
                <div className="relative h-32 w-full mt-2">
                  <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-slate-500/20" />
                  <div className="absolute bottom-1/3 left-0 right-0 h-[1px] bg-slate-500/10 border-dashed border-t border-slate-500/20" />
                  <div className="absolute bottom-2/3 left-0 right-0 h-[1px] bg-slate-500/10 border-dashed border-t border-slate-500/20" />
                  
                  <div className="flex justify-between items-end h-full px-2 gap-4">
                    {[
                      { label: 'Strategy', val: 90, target: 85 },
                      { label: 'Analytics', val: 65, target: 80 },
                      { label: 'Leadership', val: 75, target: 80 },
                      { label: 'Technical', val: 40, target: 70 },
                      { label: 'UX', val: 85, target: 60 },
                    ].map((item, i) => (
                      <div key={i} className="flex-1 flex flex-col justify-end gap-2 group relative">
                        {/* Target Marker (Ghost) */}
                        <div 
                          className="absolute w-full border-t-2 border-emerald-500/50 border-dashed z-10"
                          style={{ bottom: `${item.target}%` }}
                        />
                        
                        {/* Current Bar */}
                        <div 
                          className={`w-full rounded-t-sm transition-all duration-1000 ease-out relative ${item.val < item.target ? 'bg-amber-400' : 'bg-blue-500'}`}
                          style={{ height: `${item.val}%`, opacity: 0.9 }}
                        >
                           {/* Warning Icon if Gap */}
                           {item.val < item.target && (
                             <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-amber-500">
                               <AlertCircle className="w-3 h-3" />
                             </div>
                           )}
                        </div>
                        
                        <div className={`text-[9px] sm:text-[10px] text-center truncate ${textSecondary}`}>
                          {item.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Activity / Roadmap */}
              <div className={`flex-1 rounded-xl border ${borderColor} ${bgCard} p-5`}>
                 <div className={`text-sm font-semibold ${textPrimary} mb-4 flex items-center gap-2`}>
                   <Compass className="w-4 h-4 text-blue-500" />
                   Recommended Actions
                 </div>
                 <div className="space-y-3">
                   {[
                     { title: "Advanced SQL for PMs", type: "Course", dur: "4h left", color: "blue" },
                     { title: "System Design 101", type: "Article", dur: "15m read", color: "emerald" }
                   ].map((item, i) => (
                     <div key={i} className="flex items-center p-3 rounded-lg border border-border hover:bg-muted transition-colors">
                        <div className={`w-8 h-8 rounded-md flex items-center justify-center mr-3 ${'bg-muted'}`}>
                          <div className={`w-2 h-2 rounded-full bg-${item.color}-500`} />
                        </div>
                        <div className="flex-1">
                          <div className={`text-xs font-medium ${textPrimary}`}>{item.title}</div>
                          <div className={`text-[10px] ${textSecondary}`}>{item.type} • {item.dur}</div>
                        </div>
                        <ArrowRight className="w-3 h-3 text-slate-400" />
                     </div>
                   ))}
                 </div>
              </div>
            </div>

            {/* Right Column: Market Stats */}
            <div className="col-span-12 md:col-span-4 flex flex-col gap-6">
              <div className={`h-full rounded-xl border ${borderColor} ${bgCard} p-5 relative overflow-hidden`}>
                <div className={`text-sm font-semibold ${textPrimary} mb-4`}>Market Demand</div>
                
                {/* Heatmap-ish graphic */}
                <div className="space-y-4 relative z-10">
                   <div className="space-y-1">
                      <div className="flex justify-between text-[10px] text-slate-400">
                        <span>Salary Range</span>
                        <span className="text-emerald-500 font-medium">Top 15%</span>
                      </div>
                      <div className="flex items-end gap-1 h-12">
                         {[30, 45, 60, 40, 75, 90, 65, 50].map((h, i) => (
                           <div key={i} className="flex-1 bg-emerald-500/20 rounded-t-sm relative group">
                              <div 
                                className="absolute bottom-0 left-0 right-0 bg-emerald-500 rounded-t-sm"
                                style={{ height: `${h}%` }}
                              />
                           </div>
                         ))}
                      </div>
                   </div>

                   <div className="pt-4 border-t border-slate-500/10">
                      <div className={`text-[10px] ${textSecondary} mb-2`}>Trending Skills</div>
                      <div className="flex flex-wrap gap-1.5">
                        {['AI Strategy', 'Data Vis', 'React'].map((tag) => (
                          <span key={tag} className={`text-[9px] px-2 py-1 rounded bg-blue-500/10 text-blue-500 border border-blue-500/20`}>
                            {tag}
                          </span>
                        ))}
                      </div>
                   </div>
                </div>

                {/* Decorative BG blob */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl" />
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
