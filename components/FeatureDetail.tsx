
import React from 'react';

interface FeatureDetailProps {
  title: string;
  description: string;
  image: string;
  isDark?: boolean;
  reverse?: boolean;
  linkText: string;
}

export const FeatureDetail: React.FC<FeatureDetailProps> = ({ 
  title, 
  description, 
  image, 
  isDark = false, 
  reverse = false,
  linkText
}) => {
  return (
    <section className={`py-20 lg:py-32 ${isDark ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}`}>
      <div className="container mx-auto px-4">
        <div className={`flex flex-col lg:flex-row items-center gap-16 ${reverse ? 'lg:flex-row-reverse' : ''}`}>
          <div className="flex-1">
            <img src={image} alt={title} className="rounded-2xl shadow-2xl w-full h-auto" />
          </div>
          <div className="flex-1">
            <h2 className={`text-3xl lg:text-4xl font-merriweather mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {title}
            </h2>
            <p className={`text-lg mb-8 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              {description}
            </p>
            <a href="#" className="inline-flex items-center font-bold text-primary hover:text-primaryDark group">
              {linkText}
              <i className="fa-solid fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
            </a>
            
            <div className={`mt-12 p-6 rounded-xl border ${isDark ? 'border-slate-800 bg-slate-800/50' : 'border-slate-100 bg-slate-50'}`}>
              <p className={`italic mb-4 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                "Food analysis was not a task I wanted to take on, but it turned out to be straightforward with NutriLabel AI."
              </p>
              <div className="flex items-center gap-3">
                <img src="https://picsum.photos/40/40?grayscale" alt="User" className="w-10 h-10 rounded-full" />
                <div>
                  <div className="font-bold text-sm">Mary Mentzer</div>
                  <div className="text-xs text-slate-500">Owner, Eat Drink & Meet Mary</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
