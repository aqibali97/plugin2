
import React from 'react';
import { SiteSettings } from '../App';

interface HeroProps {
  onOpenAuth: () => void;
  settings: SiteSettings;
}

export const Hero: React.FC<HeroProps> = ({ onOpenAuth, settings }) => {
  return (
    <section className="bg-white py-16 lg:py-24 overflow-hidden">
      <div className="max-w-[1720px] mx-auto px-6 lg:px-12 relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left animate-in slide-in-from-left duration-700">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-black uppercase tracking-wider mb-6">
              AI Powered Compliance
            </div>
            <h1 className="text-4xl lg:text-7xl font-merriweather text-slate-900 leading-[1.1] mb-6 font-black">
               {settings.heroTitle.split('\n').map((line, i) => (
                 <React.Fragment key={i}>
                   {line}
                   <br />
                 </React.Fragment>
               ))}
            </h1>
            <p className="text-lg lg:text-xl text-slate-500 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
              {settings.heroSubbtitle}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button 
                onClick={onOpenAuth}
                className="w-full sm:w-auto px-10 py-5 bg-primary hover:bg-primaryDark text-white font-black uppercase tracking-widest rounded-2xl text-xs transition-all shadow-xl shadow-primary/30 hover:-translate-y-1 active:scale-95"
              >
                {settings.heroCtaText}
              </button>
            </div>
          </div>
          <div className="flex-1 relative animate-in slide-in-from-right duration-700">
            <img 
              src={settings.heroImageUrl} 
              alt="Compliance Labels" 
              className="w-full h-auto drop-shadow-2xl rounded-3xl animate-float object-cover" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};
