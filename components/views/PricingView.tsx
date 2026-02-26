
import React, { useState } from 'react';

interface PricingViewProps {
  onSignUp: () => void;
}

export const PricingView: React.FC<PricingViewProps> = ({ onSignUp }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  const plans = [
    {
      name: 'Single Serving',
      subtitle: 'Buy individual recipes',
      price: '$29',
      per: 'Per recipe',
      features: [
        'Purchase individual recipes as needed',
        '60 days of editing access',
        'Unlimited downloads',
        'Includes basic costing functionality',
        'All FDA and CFIA formats'
      ],
      cta: 'Get Started',
      active: false
    },
    {
      name: 'Business',
      subtitle: 'One user, 50 recipes/month',
      price: billingCycle === 'monthly' ? '$59' : '$49',
      per: 'Per month, billed ' + billingCycle,
      popular: true,
      features: [
        '1 user',
        '50 recipes per month',
        'Unlimited recipe storage',
        'Unlimited product costing',
        'Historical cost tracking',
        'Download labels in batches',
        'No commitment, cancel anytime'
      ],
      cta: 'Start Free Trial',
      active: true,
      bundle: billingCycle === 'monthly' ? '+$30/mo for Inventory' : '+$25/mo for Inventory'
    },
    {
      name: 'Business Plus',
      subtitle: 'Multiple users, unlimited recipes',
      price: billingCycle === 'monthly' ? '$129' : '$107',
      per: 'Per month, billed ' + billingCycle,
      features: [
        '5 users (contact for more)',
        'Unlimited recipe creation',
        'Priority support',
        'Data import available',
        'Historical cost tracking',
        'Batch label management',
        'Advanced team permissions'
      ],
      cta: 'Get Started',
      active: false,
      bundle: billingCycle === 'monthly' ? '+$70/mo for Inventory' : '+$58/mo for Inventory'
    }
  ];

  return (
    <div className="bg-white min-h-screen py-20 animate-in fade-in duration-500">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl lg:text-6xl font-merriweather font-black text-slate-900 mb-6 leading-tight">
            Free Recipe With Every Plan
          </h1>
          <p className="text-xl text-slate-600 mb-8">
            Sign up risk-free and try it for yourself. Need an expert walkthrough? 
            <button className="text-primary font-bold underline ml-1">Schedule a demo!</button>
          </p>

          <div className="flex items-center justify-center gap-4 bg-slate-100 p-1.5 rounded-2xl w-fit mx-auto shadow-inner border border-slate-200">
            <button 
              onClick={() => setBillingCycle('monthly')}
              className={`px-8 py-3 rounded-xl font-bold text-sm transition-all ${billingCycle === 'monthly' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Monthly
            </button>
            <button 
              onClick={() => setBillingCycle('annual')}
              className={`px-8 py-3 rounded-xl font-bold text-sm transition-all flex items-center gap-2 ${billingCycle === 'annual' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Annual
              <span className="bg-primary/20 text-primary px-2 py-0.5 rounded-full text-[10px] uppercase font-black tracking-widest">20% Off!</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, i) => (
            <div 
              key={i} 
              className={`relative bg-white rounded-[2.5rem] p-10 border-2 transition-all hover:translate-y-[-8px] ${plan.popular ? 'border-primary shadow-2xl shadow-primary/10 ring-4 ring-primary/5' : 'border-slate-100 shadow-xl'}`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs font-black uppercase tracking-widest px-6 py-2 rounded-full shadow-lg">
                  Most Popular!
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-black text-slate-900 mb-2">{plan.name}</h3>
                <p className="text-slate-500 text-sm font-medium">{plan.subtitle}</p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-slate-900">{plan.price}</span>
                  <span className="text-slate-400 font-bold text-sm">USD</span>
                </div>
                <div className="text-xs text-slate-400 font-bold mt-1">{plan.per}</div>
              </div>

              <button 
                onClick={onSignUp}
                className={`w-full py-4 rounded-2xl font-black text-sm uppercase tracking-widest mb-10 transition-all ${plan.popular ? 'bg-primary text-white shadow-lg shadow-primary/30 hover:bg-primaryDark' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
              >
                {plan.cta}
              </button>

              <div className="space-y-4">
                {plan.features.map((feat, j) => (
                  <div key={j} className="flex items-start gap-3">
                    <div className="mt-1 w-5 h-5 bg-primary/10 text-primary rounded-full flex items-center justify-center shrink-0">
                      <i className="fa-solid fa-check text-[10px]"></i>
                    </div>
                    <span className="text-sm text-slate-600 leading-tight font-medium" dangerouslySetInnerHTML={{ __html: feat }}></span>
                  </div>
                ))}
              </div>

              {plan.bundle && (
                <div className="mt-10 pt-8 border-t border-slate-100 text-center">
                   <p className="text-xs font-bold text-slate-400 uppercase mb-4">Add Inventory Bundle</p>
                   <div className="text-sm font-bold text-slate-700 mb-4">{plan.bundle}</div>
                   <button className="text-primary text-xs font-black hover:underline uppercase tracking-widest">
                      Bundle & Save 40%!
                   </button>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-24 text-center">
           <div className="bg-slate-900 rounded-[3rem] p-12 lg:p-20 text-white relative overflow-hidden group">
              <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
                 <div className="text-left max-w-2xl">
                    <h2 className="text-3xl lg:text-5xl font-merriweather font-black mb-6">You'll be 100% satisfied.</h2>
                    <p className="text-xl text-slate-400">If not, we'll make it right or give your money back. No complex contracts, no hidden fees.</p>
                 </div>
                 <div className="shrink-0 flex flex-col items-center">
                    <img src="https://ui-avatars.com/api/?name=Verified&background=00c389&color=fff" className="w-24 h-24 rounded-full border-4 border-slate-800 mb-4" alt="Guarantee" />
                    <div className="text-xs font-black uppercase tracking-[0.2em] text-primary">Certified Guarantee</div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
