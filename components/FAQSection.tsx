
import React from 'react';
import { FAQItem } from '../types';

const FAQS: FAQItem[] = [
  {
    question: "What is on a nutrition label?",
    answer: "Nutrition facts labels display essential nutritional information, including calories, ingredients, macronutrients like carbs, fat, fiber, and protein, and micronutrients like vitamins per serving size."
  },
  {
    question: "Why is a nutrition label important?",
    answer: "Nutrition labels help consumers make informed decisions about the foods they buy. For businesses, they are critical for remaining in compliance with regulatory bodies like the FDA and CFIA."
  },
  {
    question: "How do I make my own nutrition facts label?",
    answer: "Our easy-to-use maker simplifies the process. Set up your recipe to calculate nutrition by choosing ingredients from our USDA database, modify amounts, and generate compliant formats."
  }
];

export const FAQSection: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-[1720px] mx-auto px-6 lg:px-12">
        <h2 className="text-3xl lg:text-5xl font-merriweather text-center mb-4 text-slate-900 font-black">
          Frequently asked questions
        </h2>
        <div className="w-20 h-1.5 bg-primary mx-auto mb-20 rounded-full"></div>
        
        <div className="max-w-[1100px] mx-auto space-y-8">
          {FAQS.map((faq, i) => (
            <div key={i} className="bg-white p-8 lg:p-12 rounded-[2.5rem] shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
              <h3 className="text-xl lg:text-2xl font-black text-slate-900 mb-6 flex items-start">
                <span className="text-primary mr-4 text-2xl">Q.</span>
                {faq.question}
              </h3>
              <p className="text-slate-600 text-lg leading-relaxed pl-10">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-32 w-full">
           <div className="bg-primary p-12 lg:p-24 rounded-[4rem] text-white text-center shadow-2xl shadow-primary/20 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -z-0 translate-x-1/2 -translate-y-1/2"></div>
              <div className="relative z-10">
                <h2 className="text-4xl lg:text-6xl font-merriweather font-black mb-8 leading-tight">Simple Software for Food Businesses</h2>
                <p className="text-xl lg:text-2xl opacity-90 mb-12 max-w-3xl mx-auto font-medium">
                  Join some of the most successful food brands in creating nutrition labels, costing your products, and tracking inventory.
                </p>
                <button className="px-12 py-6 bg-white text-primary font-black uppercase text-sm tracking-[0.2em] rounded-2xl hover:shadow-2xl transition-all active:scale-95 shadow-xl">
                  Create your free label!
                </button>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};
