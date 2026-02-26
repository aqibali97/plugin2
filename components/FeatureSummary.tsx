
import React from 'react';

const FEATURES = [
  {
    title: "Secure Recipe Management",
    desc: "Keep your recipes private and secure in the cloud",
    icon: "fa-cloud",
    color: "text-sky-500"
  },
  {
    title: "Ingredients Database",
    desc: "Search our custom database, or add your own ingredients",
    icon: "fa-database",
    color: "text-primary"
  },
  {
    title: "Calculate Profit",
    desc: "Accurate costing to understand your business finances",
    icon: "fa-calculator",
    color: "text-amber-500"
  },
  {
    title: "Expert Help",
    desc: "Labeling experts to answer your regulatory questions",
    icon: "fa-user-tie",
    color: "text-purple-500"
  }
];

export const FeatureSummary: React.FC = () => {
  return (
    <section className="py-20 border-t border-slate-100">
      <div className="max-w-[1720px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {FEATURES.map((f, i) => (
            <div key={i} className="group cursor-pointer">
              <div className={`text-4xl mb-4 ${f.color} group-hover:scale-110 transition-transform`}>
                <i className={`fa-solid ${f.icon}`}></i>
              </div>
              <h3 className="font-bold text-lg mb-2 text-slate-900">{f.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
