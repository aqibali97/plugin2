
import React from 'react';
import { SiteSettings } from '../App';

interface FooterProps {
  settings: SiteSettings;
}

export const Footer: React.FC<FooterProps> = ({ settings }) => {
  return (
    <footer className="bg-white border-t border-slate-100 py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10">
          <div className="col-span-2 lg:col-span-1">
            <div className="text-xl font-bold text-primary mb-6">
              {/* Fix: Render logo based on SiteSettings logoType (icon or image) */}
              {settings.logoType === 'icon' ? (
                <i className={`fa-solid ${settings.logoIcon} mr-2`}></i>
              ) : (
                <img src={settings.logoUrl} className="h-6 object-contain mr-2 inline" alt="Logo" />
              )}
              {settings.name}
            </div>
            <ul className="space-y-3 text-slate-500 text-xs font-black uppercase tracking-widest">
              <li><a href={`tel:${settings.phone}`} className="hover:text-primary"><i className="fa-solid fa-phone mr-2 text-slate-300"></i> {settings.phone}</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-merriweather text-slate-900 mb-6 font-black">Company</h4>
            <ul className="space-y-3 text-slate-500 text-sm">
              <li><a href="#" className="hover:text-primary">About Us</a></li>
              <li><a href="#" className="hover:text-primary">Pricing</a></li>
              <li><a href="#" className="hover:text-primary">Legal Terms</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-merriweather text-slate-900 mb-6 font-black">Support</h4>
            <ul className="space-y-3 text-slate-500 text-sm">
              <li><a href="#" className="hover:text-primary">Knowledge Base</a></li>
              <li><a href="#" className="hover:text-primary">Contact Support</a></li>
            </ul>
          </div>

          <div className="col-span-2 hidden lg:block">
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
               <div className="font-black text-[10px] text-slate-400 uppercase tracking-widest mb-2">Need Expert Help?</div>
               <div className="text-sm text-slate-600 mb-4">Our labeling specialists can review your first label for free.</div>
               <button className="text-primary text-xs font-black hover:underline uppercase tracking-widest">Chat with us</button>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">
          <p>Copyright &copy; 2011-2026 {settings.name}, LLC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
