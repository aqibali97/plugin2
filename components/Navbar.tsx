
import React, { useState } from 'react';
import { SiteSettings } from '../App';

interface NavbarProps {
  onOpenAuth: (mode: 'login' | 'signup') => void;
  onNavigate?: (view: string) => void;
  settings: SiteSettings;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAuth, onNavigate, settings }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-slate-100 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <button onClick={() => onNavigate?.('dashboard')} className="flex items-center gap-3">
            <span className="text-2xl font-bold text-primary flex items-center gap-3">
              {settings.logoType === 'icon' ? (
                <i className={`fa-solid ${settings.logoIcon}`}></i>
              ) : (
                <img src={settings.logoUrl} className="h-8 object-contain" alt="Logo" />
              )}
              <span className="text-slate-900 tracking-tight">{settings.name}</span>
            </span>
          </button>
          
          <div className="hidden lg:flex items-center space-x-6 text-sm font-bold text-slate-600">
            <button onClick={() => onNavigate?.('pricing')} className="hover:text-primary transition-colors uppercase tracking-widest text-xs">Pricing</button>
            <a href="#" className="hover:text-primary transition-colors uppercase tracking-widest text-xs">Features</a>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button onClick={() => onOpenAuth('login')} className="text-xs font-black uppercase tracking-widest text-slate-500 hover:text-primary hidden sm:block">Login</button>
          <button onClick={() => onOpenAuth('signup')} className="px-6 py-3 bg-primary text-white text-xs font-black uppercase tracking-widest rounded-xl hover:bg-primaryDark shadow-lg shadow-primary/20 transition-all active:scale-95">
             {settings.heroCtaText}
          </button>
          <button className="lg:hidden text-slate-600 p-2" onClick={() => setIsOpen(!isOpen)}><i className={`fa-solid ${isOpen ? 'fa-xmark' : 'fa-bars'} text-2xl`}></i></button>
        </div>
      </div>
    </nav>
  );
};
