
import React from 'react';
import { UserRole, DashboardView, Recipe } from '../App';
import { NutritionLabel } from './NutritionLabel';

interface DashboardProps {
  role: UserRole;
  recipes: Recipe[];
  onNavigate: (view: DashboardView) => void;
  quota?: { used: number, total: number };
}

// Add a shared interface for stat items to ensure consistent typing across union arrays
interface StatItem {
  label: string;
  value: string;
  icon: string;
  color: string;
  sub?: string;
}

export const Dashboard: React.FC<DashboardProps> = ({ role, recipes, onNavigate, quota }) => {
  const latestRecipe = recipes[0];
  
  // Define Admin-Specific Business Intelligence Stats
  // Fix: Explicitly type adminStats as StatItem[]
  const adminStats: StatItem[] = [
    { label: 'Total Registered', value: '1,248', icon: 'fa-users', color: 'bg-indigo-600', sub: '+12% this month' },
    { label: 'Paid Subscriptions', value: '482', icon: 'fa-user-check', color: 'bg-primary', sub: '38.6% Conversion' },
    { label: 'Unpaid / Trials', value: '766', icon: 'fa-user-clock', color: 'bg-slate-400', sub: 'Active leads' },
    { label: 'Total Revenue', value: '$142,500', icon: 'fa-dollar-sign', color: 'bg-emerald-600', sub: 'ARR: $1.7M' },
    { label: 'Sample Labels', value: '3,421', icon: 'fa-flask', color: 'bg-amber-500', sub: 'Draft generations' },
    { label: 'Paid Labels', value: '8,912', icon: 'fa-certificate', color: 'bg-blue-600', sub: 'Regulatory exports' },
  ];

  // User-Specific Workspace Stats
  // Fix: Explicitly type userStats as StatItem[]
  const userStats: StatItem[] = [
    { label: 'Total Labels', value: recipes.length.toString(), icon: 'fa-tag', color: 'bg-primary' },
    { label: 'FDA Approved', value: recipes.filter(r => r.status === 'Approved').length.toString(), icon: 'fa-shield-check', color: 'bg-blue-500' },
    { label: 'Active Drafts', value: recipes.filter(r => r.status === 'Draft').length.toString(), icon: 'fa-file-signature', color: 'bg-amber-500' },
    { label: 'Plan Usage', value: quota ? `${quota.used}/${quota.total}` : 'N/A', icon: 'fa-chart-line', color: 'bg-indigo-500' },
  ];

  const displayStats = role === 'Admin' ? adminStats : userStats;

  const handleDownloadLatest = () => {
    const labelElement = document.getElementById('dashboard-preview-label');
    if (labelElement) {
      const svgHeader = `data:image/svg+xml;charset=utf-8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="600"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" style="font-family:sans-serif">${labelElement.innerHTML}</div></foreignObject></svg>`;
      const link = document.createElement('a');
      link.href = svgHeader;
      link.download = `${latestRecipe?.name.replace(/\s+/g, '_') || 'Label'}_Export.svg`;
      link.click();
    }
  };

  return (
    <div className="max-w-6xl animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            {role === 'Admin' ? 'Business Intelligence' : 'Customer Workspace'}
          </h2>
          <p className="text-slate-500 font-medium">
            {role === 'Admin' ? 'Tracking user conversion, revenue, and platform-wide label activity.' : 'Manage your professional nutrition labels.'}
          </p>
        </div>
        <div className="flex gap-3">
          {role === 'Admin' && (
            <button 
              onClick={() => onNavigate('site-editor')}
              className="px-6 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-black transition-all text-sm flex items-center gap-2"
            >
              <i className="fa-solid fa-pen-to-square"></i>
              Customize Theme
            </button>
          )}
          <button 
            onClick={() => onNavigate('recipes')}
            className="px-6 py-3 bg-primary text-white font-bold rounded-xl shadow-xl shadow-primary/20 hover:bg-primaryDark transition-all text-sm flex items-center gap-2"
          >
            <i className="fa-solid fa-plus-circle"></i>
            New Label Project
          </button>
        </div>
      </div>

      {/* Dynamic Stat Cards */}
      <div className={`grid grid-cols-1 sm:grid-cols-2 ${role === 'Admin' ? 'lg:grid-cols-3' : 'lg:grid-cols-4'} gap-6 mb-12`}>
        {displayStats.map((s, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-5 hover:shadow-md transition-all cursor-default group">
            <div className={`w-14 h-14 ${s.color} rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg shrink-0 group-hover:scale-110 transition-transform`}>
              <i className={`fa-solid ${s.icon}`}></i>
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{s.label}</p>
              <p className="text-2xl font-black text-slate-900 leading-none mb-1">{s.value}</p>
              {/* Fix: Safely access sub property now that s is typed as StatItem */}
              {s.sub && <p className="text-[10px] font-bold text-slate-400">{s.sub}</p>}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="font-black text-slate-900 text-sm uppercase tracking-widest">
                {role === 'Admin' ? 'Recent Platform Activity' : 'My Active Projects'}
              </h3>
              <button onClick={() => onNavigate('recipes')} className="text-xs font-black text-primary uppercase tracking-widest hover:underline">View Full Logs</button>
            </div>
            <div className="divide-y divide-slate-100">
              {recipes.length > 0 ? recipes.slice(0, 5).map((r) => (
                <div key={r.id} className="p-6 flex items-center justify-between hover:bg-slate-50/50 transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400 group-hover:text-primary transition-colors">
                      <i className="fa-solid fa-file-invoice"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800">{r.name}</h4>
                      <p className="text-xs text-slate-400 font-medium">{role === 'Admin' ? 'User ID: #376482' : `Modified ${r.lastEdited}`}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${
                      r.status === 'Approved' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {r.status}
                    </span>
                    <button onClick={() => onNavigate('recipes')} className="p-2 text-slate-300 hover:text-slate-600 transition-colors">
                      <i className="fa-solid fa-chevron-right"></i>
                    </button>
                  </div>
                </div>
              )) : (
                <div className="p-12 text-center">
                   <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">No activity to report.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
          {latestRecipe && role !== 'Admin' && (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden animate-in slide-in-from-right duration-500">
              <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                <span className="text-[10px] font-black uppercase text-slate-400">Quick Label Preview</span>
                <button onClick={handleDownloadLatest} className="text-primary hover:text-primaryDark">
                  <i className="fa-solid fa-circle-down text-lg"></i>
                </button>
              </div>
              <div className="p-6 flex flex-col items-center bg-slate-50/30">
                <div id="dashboard-preview-label" className="transform scale-[0.75] origin-top mb-[-60px]">
                  <NutritionLabel data={{ calories: latestRecipe.calories, servingsPerContainer: latestRecipe.servings }} userRole={role} />
                </div>
                <button onClick={() => onNavigate('recipes')} className="w-full py-3 mt-6 bg-slate-900 text-white font-bold rounded-xl text-xs uppercase tracking-widest">
                  Studio Launch
                </button>
              </div>
            </div>
          )}
          
          {role === 'Admin' && (
            <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl group-hover:scale-150 transition-transform"></div>
               <h4 className="text-sm font-black uppercase tracking-widest mb-6 relative z-10">Admin Quick Actions</h4>
               <div className="space-y-4 relative z-10">
                 <button className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl text-left px-4 text-xs font-bold transition-all flex items-center gap-3">
                   <i className="fa-solid fa-file-export text-primary"></i> Export Revenue Report (CSV)
                 </button>
                 <button className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl text-left px-4 text-xs font-bold transition-all flex items-center gap-3">
                   <i className="fa-solid fa-user-plus text-primary"></i> Create Manual Account
                 </button>
                 <button className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl text-left px-4 text-xs font-bold transition-all flex items-center gap-3">
                   <i className="fa-solid fa-envelope-open-text text-primary"></i> Broadcast Maintenance Email
                 </button>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
