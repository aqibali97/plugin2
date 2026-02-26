import React from 'react';
import { UserRole, DashboardView, SiteSettings } from '../App.tsx';

interface SidebarProps {
  role: UserRole;
  activeView: DashboardView;
  onViewChange: (view: DashboardView) => void;
  onLogout: () => void;
  siteSettings: SiteSettings;
  onToggleFullscreen?: () => void;
  isFullscreen?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  role, 
  activeView, 
  onViewChange, 
  onLogout, 
  siteSettings,
  onToggleFullscreen,
  isFullscreen
}) => {
  const menuItems: { icon: string, label: string, id: DashboardView }[] = [
    { icon: 'fa-chart-pie', label: 'Dashboard', id: 'dashboard' },
    { icon: 'fa-book-open', label: 'My Recipes', id: 'recipes' },
  ];

  const adminItems: { icon: string, label: string, id: DashboardView }[] = [
    { icon: 'fa-flask', label: 'Ingredient Bank', id: 'ingredients' },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-full border-r border-slate-800 shrink-0">
      <div className="p-6">
        <div className="flex items-center gap-3 text-white mb-10 group cursor-pointer">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white text-xl shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
             {siteSettings.logoType === 'icon' ? (
                <i className={`fa-solid ${siteSettings.logoIcon}`}></i>
             ) : (
                <img src={siteSettings.logoUrl} className="w-6 h-6 object-contain invert" alt="Logo" />
             )}
          </div>
          <span className="text-lg font-bold tracking-tight leading-tight">{siteSettings.name}</span>
        </div>

        <nav className="space-y-1">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 ml-2">Workspace</p>
          {menuItems.map((item) => (
            <button 
              key={item.id} 
              onClick={() => onViewChange(item.id)}
              className={`flex items-center gap-3 px-3 py-2.5 w-full rounded-lg transition-all text-sm font-medium text-left ${activeView === item.id ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'hover:bg-slate-800 hover:text-white'}`}
            >
              <i className={`fa-solid ${item.icon} w-5 text-center`}></i>
              {item.label}
            </button>
          ))}
        </nav>

        {(role === 'Admin' || role === 'User') && (
          <nav className="space-y-1 mt-10">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 ml-2">Resources</p>
            {adminItems.map((item) => (
              <button 
                key={item.id} 
                onClick={() => onViewChange(item.id)}
                className={`flex items-center gap-3 px-3 py-2.5 w-full rounded-lg transition-all text-sm font-medium text-left ${activeView === item.id ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'hover:bg-slate-800 hover:text-white'}`}
              >
                <i className={`fa-solid ${item.icon} w-5 text-center`}></i>
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </div>

      <div className="mt-auto p-6 border-t border-slate-800">
        {onToggleFullscreen && (
          <button 
            onClick={onToggleFullscreen}
            className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all text-xs font-black uppercase mb-4 border border-slate-800"
          >
            <i className={`fa-solid ${isFullscreen ? 'fa-minimize' : 'fa-maximize'} w-5 text-center`}></i>
            {isFullscreen ? 'Exit Full Screen' : 'Full Screen Mode'}
          </button>
        )}
        
        <div className="mb-4 px-3 py-2 bg-slate-800/50 rounded-lg">
           <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Signed in as</p>
           <p className="text-xs font-bold text-white truncate">{role === 'Admin' ? 'Administrator' : 'Verified User'}</p>
        </div>
        <button 
          onClick={onLogout}
          className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-slate-400 hover:text-white hover:bg-red-500/10 transition-all text-sm font-bold"
        >
          <i className="fa-solid fa-right-from-bracket w-5 text-center"></i>
          Sign Out
        </button>
      </div>
    </aside>
  );
};