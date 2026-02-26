import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar.tsx';
import { Dashboard } from './components/Dashboard.tsx';
import { RecipesView } from './components/views/RecipesView.tsx';
import { IngredientsView } from './components/views/IngredientsView.tsx';
import { PricingView } from './components/views/PricingView.tsx';
import { AuthModal } from './components/AuthModal.tsx';
import { NutrientProfile, IngredientItem } from './types.ts';

export type UserRole = 'Guest' | 'User' | 'Admin';
export type DashboardView = 'dashboard' | 'recipes' | 'ingredients' | 'inventory' | 'users' | 'security' | 'settings' | 'pricing' | 'site-editor' | 'products';

declare global {
  interface Window {
    nutrilabel_wp_config?: {
      isWP: boolean;
      isLoggedIn: boolean;
      isAdmin: boolean;
      userName: string;
      loginUrl: string;
      registerUrl: string;
    };
  }
}

export interface SiteSettings {
  name: string;
  logoType: 'icon' | 'image';
  logoIcon: string;
  logoUrl: string;
  heroTitle: string;
  heroSubbtitle: string;
  heroImageUrl: string;
  heroCtaText: string;
  phone: string;
  supportEmail: string;
  primaryColor: string;
}

export interface Recipe extends NutrientProfile {
  id: string;
  name: string;
  status: 'Approved' | 'Pending' | 'Draft';
  cost: string;
  servings: number;
  suggestedServing: string;
  servingSizeWeight: number;
  servingSizeUnit: string;
  lastEdited: string;
  ingredients: IngredientItem[];
  moistureLoss: number;
  yieldMethod: 'serving' | 'package';
  totalWeight: number;
}

const INITIAL_RECIPES: Recipe[] = [
  { 
    id: '1', 
    name: 'Sample Protein Bar', 
    status: 'Draft', 
    calories: 210, 
    totalFat: 8,
    saturatedFat: 2,
    transFat: 0,
    cholesterol: 0,
    sodium: 140,
    totalCarb: 24,
    dietaryFiber: 5,
    totalSugars: 12,
    addedSugars: 4,
    protein: 20,
    vitaminD: 2,
    calcium: 150,
    iron: 3,
    potassium: 350,
    cost: '$0.85', 
    servings: 1, 
    suggestedServing: '1 bar (60g)',
    servingSizeWeight: 60,
    servingSizeUnit: 'g',
    lastEdited: 'Today',
    ingredients: [],
    moistureLoss: 0,
    yieldMethod: 'serving',
    totalWeight: 60
  }
];

const App: React.FC = () => {
  const [userRole, setUserRole] = useState<UserRole>('Guest');
  const [activeView, setActiveView] = useState<DashboardView>('dashboard');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [recipes, setRecipes] = useState<Recipe[]>(INITIAL_RECIPES);
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  const wpConfig = window.nutrilabel_wp_config;
  const isWP = !!wpConfig?.isWP;

  useEffect(() => {
    if (wpConfig?.isAdmin) {
      setUserRole('Admin');
      setActiveView('dashboard');
    } else if (wpConfig?.isLoggedIn) {
      setUserRole('User');
      setActiveView('dashboard');
    }
  }, [wpConfig]);

  const [siteSettings] = useState<SiteSettings>({
    name: 'NutriLabel AI',
    logoType: 'icon',
    logoIcon: 'fa-barcode',
    logoUrl: '',
    heroTitle: 'Compliance Studio',
    heroSubbtitle: 'Professional label generation.',
    heroImageUrl: '',
    heroCtaText: 'Launch Studio',
    phone: '',
    supportEmail: 'support@nutrilabel.ai',
    primaryColor: '#00c389'
  });

  const toggleFullscreen = () => {
    const root = document.getElementById('nutrilabel-wp-root');
    if (root) {
      if (!isFullscreen) {
        root.classList.add('nutrilabel-fullscreen-active');
        document.body.style.overflow = 'hidden';
      } else {
        root.classList.remove('nutrilabel-fullscreen-active');
        document.body.style.overflow = '';
      }
      setIsFullscreen(!isFullscreen);
    }
  };

  const handleLogin = (role: UserRole) => {
    setUserRole(role);
    setActiveView('dashboard');
    setIsAuthModalOpen(false);
  };

  const handleLogout = () => {
    if (isWP) {
      window.location.href = wpConfig?.loginUrl.replace('action=login', 'action=logout') || '/wp-login.php?action=logout';
    } else {
      setUserRole('Guest');
    }
  };

  const handleDeleteRecipe = (id: string) => {
    if (window.confirm('Delete this recipe?')) {
      setRecipes(prev => prev.filter(r => r.id !== id));
    }
  };

  const handleAddRecipe = (newRecipe: Partial<Recipe>) => {
    const recipe: Recipe = {
      id: Math.random().toString(36).substr(2, 9),
      name: newRecipe.name || 'Untitled Project',
      status: 'Draft',
      calories: newRecipe.calories || 0,
      totalFat: newRecipe.totalFat || 0,
      saturatedFat: newRecipe.saturatedFat || 0,
      transFat: newRecipe.transFat || 0,
      cholesterol: newRecipe.cholesterol || 0,
      sodium: newRecipe.sodium || 0,
      totalCarb: newRecipe.totalCarb || 0,
      dietaryFiber: newRecipe.dietaryFiber || 0,
      totalSugars: newRecipe.totalSugars || 0,
      addedSugars: newRecipe.addedSugars || 0,
      protein: newRecipe.protein || 0,
      vitaminD: newRecipe.vitaminD || 0,
      calcium: newRecipe.calcium || 0,
      iron: newRecipe.iron || 0,
      potassium: newRecipe.potassium || 0,
      cost: '$0.00',
      servings: newRecipe.servings || 1,
      suggestedServing: newRecipe.suggestedServing || '1 serving',
      servingSizeWeight: newRecipe.servingSizeWeight || 100,
      servingSizeUnit: 'g',
      lastEdited: new Date().toLocaleDateString(),
      ingredients: newRecipe.ingredients || [],
      moistureLoss: newRecipe.moistureLoss || 0,
      yieldMethod: newRecipe.yieldMethod || 'serving',
      totalWeight: 0
    };
    setRecipes(prev => [recipe, ...prev]);
    setActiveView('recipes');
  };

  const handleUpdateRecipe = (updatedRecipe: Recipe) => {
    setRecipes(prev => prev.map(r => r.id === updatedRecipe.id ? { ...updatedRecipe, lastEdited: new Date().toLocaleDateString() } : r));
  };

  if (userRole === 'Guest') {
    return (
      <div className="nutrilabel-ai-wrapper min-h-[850px] flex items-center justify-center bg-[#f8fafc] p-10 font-sans">
        <div className="bg-white rounded-[3rem] shadow-2xl border-2 border-slate-100 max-w-lg w-full p-16 text-center animate-in zoom-in duration-500">
          <div className="w-24 h-24 bg-primary text-white rounded-[2rem] flex items-center justify-center text-4xl mx-auto mb-10 shadow-2xl shadow-primary/20">
            <i className="fa-solid fa-barcode"></i>
          </div>
          <h2 className="text-4xl font-black text-slate-900 mb-4 uppercase italic tracking-tighter">Label Studio</h2>
          <p className="text-slate-500 font-bold text-sm mb-12 leading-relaxed">
            Professional FDA & CFIA Compliance Engine.<br/>Generate labels in seconds.
          </p>
          <div className="space-y-4">
            {isWP ? (
              <a href={wpConfig?.loginUrl} className="group w-full px-10 py-6 bg-slate-900 text-white font-black uppercase text-xs tracking-widest rounded-3xl hover:bg-black transition-all shadow-xl flex items-center justify-center gap-4">
                 <i className="fa-solid fa-bolt text-primary group-hover:scale-125 transition-transform"></i> 
                 Login to Studio
              </a>
            ) : (
              <button onClick={() => { setAuthMode('login'); setIsAuthModalOpen(true); }} className="w-full px-10 py-6 bg-primary text-white font-black uppercase text-xs tracking-widest rounded-3xl hover:bg-primaryDark transition-all shadow-xl shadow-primary/20">
                Launch Application
              </button>
            )}
          </div>
        </div>
        <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} mode={authMode} onLogin={handleLogin} />
      </div>
    );
  }

  return (
    <div className={`nutrilabel-ai-wrapper bg-white font-sans transition-all w-full min-h-[900px] flex flex-col ${isFullscreen ? 'fixed inset-0 z-[99999]' : ''}`}>
      <div className={`flex flex-1 bg-slate-50 overflow-hidden ${isFullscreen ? 'h-full' : 'h-[900px]'}`}>
        <Sidebar 
          role={userRole} 
          activeView={activeView} 
          onViewChange={setActiveView} 
          onLogout={handleLogout} 
          siteSettings={siteSettings}
          onToggleFullscreen={toggleFullscreen}
          isFullscreen={isFullscreen}
        />
        <div className="flex-1 flex flex-col overflow-hidden">
          <header className="h-24 bg-white border-b border-slate-200 flex items-center justify-between px-12 shrink-0">
            <h1 className="text-sm font-black text-slate-900 uppercase italic flex items-center gap-4">
              <i className={`fa-solid ${activeView === 'dashboard' ? 'fa-chart-line' : activeView === 'recipes' ? 'fa-flask' : 'fa-list'} text-primary/40 text-2xl`}></i>
              {activeView}
            </h1>
            <div className="flex items-center gap-8">
              <div className="hidden sm:block text-[11px] font-black uppercase text-slate-400 tracking-widest">
                Authenticated: <span className="text-primary">{wpConfig?.userName || 'Member'}</span>
              </div>
              <button 
                onClick={() => setActiveView('recipes')}
                className="px-8 py-3.5 bg-primary text-white font-black uppercase text-xs rounded-2xl shadow-xl shadow-primary/20 hover:bg-primaryDark transition-all active:scale-95"
              >
                + New Label
              </button>
            </div>
          </header>
          <main className="flex-1 overflow-y-auto p-12 no-scrollbar bg-slate-50">
            {activeView === 'dashboard' && <Dashboard role={userRole} recipes={recipes} onNavigate={setActiveView} />}
            {activeView === 'recipes' && <RecipesView recipes={recipes} onDelete={handleDeleteRecipe} onAdd={handleAddRecipe} onUpdate={handleUpdateRecipe} userRole={userRole} />}
            {activeView === 'ingredients' && <IngredientsView />}
            {activeView === 'pricing' && <PricingView onSignUp={() => {}} />}
          </main>
        </div>
      </div>
    </div>
  );
};
export default App;
