
import React, { useState } from 'react';
import { SiteSettings } from '../../App';

interface SiteEditorViewProps {
  settings: SiteSettings;
  onUpdate: (settings: SiteSettings) => void;
}

export const SiteEditorView: React.FC<SiteEditorViewProps> = ({ settings, onUpdate }) => {
  const [localSettings, setLocalSettings] = useState(settings);
  const [activeTab, setActiveTab] = useState<'branding' | 'hero' | 'support'>('branding');

  const handleApply = () => {
    onUpdate(localSettings);
    alert('Site theme and branding updated successfully!');
  };

  const logos = [
    { class: 'fa-leaf', label: 'Eco Leaf' },
    { class: 'fa-wheat-awn', label: 'Grain' },
    { class: 'fa-flask-vial', label: 'Laboratory' },
    { class: 'fa-barcode', label: 'Retail' },
    { class: 'fa-bowl-food', label: 'Nutrition' },
  ];

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-140px)] gap-0 -m-8 animate-in slide-in-from-right duration-500">
      {/* Editor Sidebar */}
      <div className="w-full lg:w-96 bg-white border-r border-slate-200 flex flex-col h-full overflow-hidden">
        <div className="p-6 border-b border-slate-100 shrink-0 bg-white z-10">
          <h2 className="text-lg font-black text-slate-900 flex items-center gap-3">
             <i className="fa-solid fa-paintbrush text-primary"></i> Design Studio
          </h2>
          <div className="flex gap-2 mt-4 bg-slate-100 p-1 rounded-xl">
            {(['branding', 'hero', 'support'] as const).map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all ${activeTab === tab ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
           {activeTab === 'branding' && (
             <div className="space-y-6 animate-in fade-in slide-in-from-left-2">
                <div>
                   <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Platform Name</label>
                   <input 
                     type="text" 
                     className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary outline-none font-bold text-sm"
                     value={localSettings.name}
                     onChange={(e) => setLocalSettings({...localSettings, name: e.target.value})}
                   />
                </div>
                <div>
                   <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Logo Type</label>
                   <div className="flex gap-2">
                      <button onClick={() => setLocalSettings({...localSettings, logoType: 'icon'})} className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${localSettings.logoType === 'icon' ? 'bg-primary/10 border-primary text-primary' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>Icon</button>
                      <button onClick={() => setLocalSettings({...localSettings, logoType: 'image'})} className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${localSettings.logoType === 'image' ? 'bg-primary/10 border-primary text-primary' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>Image URL</button>
                   </div>
                </div>
                {localSettings.logoType === 'icon' ? (
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Select Icon</label>
                    <div className="grid grid-cols-5 gap-2">
                       {logos.map(l => (
                         <button 
                           key={l.class} 
                           onClick={() => setLocalSettings({...localSettings, logoIcon: l.class})}
                           className={`h-10 rounded-lg flex items-center justify-center border transition-all ${localSettings.logoIcon === l.class ? 'border-primary bg-primary/10 text-primary shadow-sm' : 'border-slate-100 bg-slate-50 text-slate-400'}`}
                         >
                            <i className={`fa-solid ${l.class}`}></i>
                         </button>
                       ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Logo Image URL</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary outline-none font-mono text-[10px]"
                      value={localSettings.logoUrl}
                      onChange={(e) => setLocalSettings({...localSettings, logoUrl: e.target.value})}
                      placeholder="https://example.com/logo.png"
                    />
                  </div>
                )}
             </div>
           )}

           {activeTab === 'hero' && (
             <div className="space-y-6 animate-in fade-in slide-in-from-left-2">
                <div>
                   <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Main Heading</label>
                   <textarea 
                     rows={3}
                     className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary outline-none font-bold text-sm resize-none"
                     value={localSettings.heroTitle}
                     onChange={(e) => setLocalSettings({...localSettings, heroTitle: e.target.value})}
                   />
                </div>
                <div>
                   <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Sub-headline</label>
                   <textarea 
                     rows={4}
                     className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary outline-none text-xs leading-relaxed resize-none text-slate-600"
                     value={localSettings.heroSubbtitle}
                     onChange={(e) => setLocalSettings({...localSettings, heroSubbtitle: e.target.value})}
                   />
                </div>
                <div>
                   <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Hero Image URL</label>
                   <input 
                     type="text" 
                     className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary outline-none font-mono text-[10px]"
                     value={localSettings.heroImageUrl}
                     onChange={(e) => setLocalSettings({...localSettings, heroImageUrl: e.target.value})}
                   />
                </div>
                <div>
                   <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Primary CTA Text</label>
                   <input 
                     type="text" 
                     className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary outline-none font-bold text-sm"
                     value={localSettings.heroCtaText}
                     onChange={(e) => setLocalSettings({...localSettings, heroCtaText: e.target.value})}
                   />
                </div>
             </div>
           )}

           {activeTab === 'support' && (
             <div className="space-y-6 animate-in fade-in slide-in-from-left-2">
                <div>
                   <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Support Phone</label>
                   <input 
                     type="text" 
                     className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary outline-none font-bold text-sm"
                     value={localSettings.phone}
                     onChange={(e) => setLocalSettings({...localSettings, phone: e.target.value})}
                   />
                </div>
                <div>
                   <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Support Email</label>
                   <input 
                     type="email" 
                     className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary outline-none font-bold text-sm"
                     value={localSettings.supportEmail}
                     onChange={(e) => setLocalSettings({...localSettings, supportEmail: e.target.value})}
                   />
                </div>
             </div>
           )}
        </div>

        <div className="p-6 border-t border-slate-100 bg-slate-50 shrink-0">
           <button 
             onClick={handleApply}
             className="w-full py-4 bg-primary text-white font-black text-xs uppercase tracking-widest rounded-2xl shadow-xl shadow-primary/20 hover:bg-primaryDark transition-all active:scale-95"
           >
             Save Theme Settings
           </button>
        </div>
      </div>

      {/* Full Preview Pane */}
      <div className="flex-1 bg-slate-100 p-8 flex flex-col relative overflow-hidden group">
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 px-4 py-1.5 bg-slate-900 text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-2xl">
           Live Site Preview
        </div>
        
        <div className="w-full h-full bg-white rounded-3xl shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)] border border-slate-200 overflow-y-auto scroll-smooth">
           {/* Mock Public Site Contents */}
           <div className="min-w-[800px]">
              {/* Navbar */}
              <header className="px-10 py-5 flex items-center justify-between border-b border-slate-50 sticky top-0 bg-white/90 backdrop-blur-md z-10">
                 <div className="flex items-center gap-3">
                    {localSettings.logoType === 'icon' ? (
                      <i className={`fa-solid ${localSettings.logoIcon} text-primary text-2xl`}></i>
                    ) : (
                      <img src={localSettings.logoUrl} className="h-8 object-contain" alt="Logo" />
                    )}
                    <span className="text-xl font-black text-slate-900">{localSettings.name}</span>
                 </div>
                 <div className="flex items-center gap-8 text-xs font-black uppercase tracking-widest text-slate-400">
                    <span>Pricing</span>
                    <span>Features</span>
                    <div className="px-6 py-2.5 bg-primary text-white rounded-xl">{localSettings.heroCtaText}</div>
                 </div>
              </header>

              {/* Hero */}
              <div className="px-12 py-24 flex items-center gap-16 border-b border-slate-50">
                 <div className="flex-1">
                    <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest rounded-full mb-6">AI Labeling Platform</div>
                    <h1 className="text-5xl font-merriweather font-black text-slate-900 leading-[1.1] mb-6">{localSettings.heroTitle}</h1>
                    <p className="text-lg text-slate-500 mb-10 leading-relaxed">{localSettings.heroSubbtitle}</p>
                    <div className="px-10 py-4 bg-primary text-white font-black uppercase text-xs tracking-widest rounded-2xl w-fit shadow-xl shadow-primary/20">
                       {localSettings.heroCtaText}
                    </div>
                 </div>
                 <div className="flex-1">
                    <img src={localSettings.heroImageUrl} className="w-full h-auto drop-shadow-2xl rounded-2xl transform hover:scale-105 transition-transform" alt="Hero" />
                 </div>
              </div>

              {/* Stats / Trust */}
              <div className="py-16 text-center border-b border-slate-50 bg-slate-50/30">
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-8">Trusted by 2,000+ Brands</p>
                 <div className="flex justify-center gap-16 opacity-30 grayscale items-center">
                    <i className="fa-solid fa-cookie-bite text-4xl"></i>
                    <i className="fa-solid fa-bottle-dropper text-4xl"></i>
                    <i className="fa-solid fa-cake-candles text-4xl"></i>
                    <i className="fa-solid fa-wheat-awn text-4xl"></i>
                 </div>
              </div>

              {/* Features Placeholder */}
              <div className="p-20 grid grid-cols-3 gap-12 text-center">
                 {[1,2,3].map(i => (
                    <div key={i} className="space-y-4">
                       <div className="w-16 h-16 bg-slate-50 rounded-2xl mx-auto flex items-center justify-center text-primary text-2xl">
                          <i className={`fa-solid ${i === 1 ? 'fa-bolt' : i === 2 ? 'fa-shield-halved' : 'fa-calculator'}`}></i>
                       </div>
                       <h4 className="font-bold text-slate-900">Feature Headline {i}</h4>
                       <p className="text-xs text-slate-500 leading-relaxed">Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod.</p>
                    </div>
                 ))}
              </div>

              {/* Footer */}
              <footer className="p-16 bg-slate-900 text-white flex justify-between items-start">
                 <div>
                    <div className="flex items-center gap-2 mb-6">
                       {localSettings.logoType === 'icon' ? (
                         <i className={`fa-solid ${localSettings.logoIcon} text-primary`}></i>
                       ) : (
                         <img src={localSettings.logoUrl} className="h-5 invert" alt="Logo" />
                       )}
                       <span className="font-bold">{localSettings.name}</span>
                    </div>
                    <p className="text-xs text-slate-500">The world's leading label design platform.</p>
                 </div>
                 <div className="text-right space-y-4">
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Connect</p>
                    <div className="text-sm font-bold">{localSettings.phone}</div>
                    <div className="text-xs text-primary">{localSettings.supportEmail}</div>
                 </div>
              </footer>
           </div>
        </div>
      </div>
    </div>
  );
};
