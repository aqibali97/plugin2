
import React, { useState, useEffect, useRef } from 'react';
import { Recipe, UserRole } from '../../App';
import { NutritionLabel } from '../NutritionLabel';
import { analyzeIngredients, EnhancedAnalysis } from '../../services/geminiService';
import { IngredientItem } from '../../types';

interface RecipesViewProps {
  recipes: Recipe[];
  onDelete: (id: string) => void;
  onAdd: (recipe: Partial<Recipe>) => void;
  onUpdate: (recipe: Recipe) => void;
  userRole: UserRole;
}

export const RecipesView: React.FC<RecipesViewProps> = ({ recipes, onDelete, onAdd, onUpdate, userRole }) => {
  const [editingRecipe, setEditingRecipe] = useState<Recipe | null>(null);
  const [localRecipe, setLocalRecipe] = useState<Recipe | null>(null);
  const [paragraphInput, setParagraphInput] = useState('');
  const [isBuilding, setIsBuilding] = useState(false);
  const [progress, setProgress] = useState(0);
  const [reviewData, setReviewData] = useState<EnhancedAnalysis | null>(null);

  useEffect(() => {
    if (editingRecipe) setLocalRecipe(JSON.parse(JSON.stringify(editingRecipe)));
    else {
      setLocalRecipe(null);
      setReviewData(null);
    }
  }, [editingRecipe]);

  useEffect(() => {
    let interval: any;
    if (isBuilding) {
      setProgress(0);
      interval = setInterval(() => {
        setProgress(prev => (prev < 98 ? prev + Math.random() * 2 : prev));
      }, 80);
    } else {
      setProgress(100);
      return () => clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isBuilding]);

  const handleSaveChanges = () => {
    if (localRecipe) {
      onUpdate(localRecipe);
      setEditingRecipe(null);
    }
  };

  const handleBuildRecipe = async () => {
    if (!localRecipe || !paragraphInput.trim()) return;
    setIsBuilding(true);
    try {
      const analysis = await analyzeIngredients(paragraphInput);
      setReviewData(analysis);
    } catch (err: any) {
      console.error("Analysis Failed:", err);
      alert(`Analysis Failed: ${err.message}. Try again with simpler text.`);
    } finally {
      setIsBuilding(false);
    }
  };

  const finalizeReview = () => {
    if (!reviewData || !localRecipe) return;

    const servings = Math.max(1, reviewData.servingsPerContainer || 1);

    // Calculate per-serving values explicitly for ALL nutrients
    const perServing = {
      calories: Math.round((reviewData.calories || 0) / servings),
      totalFat: (reviewData.totalFat || 0) / servings,
      saturatedFat: (reviewData.saturatedFat || 0) / servings,
      transFat: (reviewData.transFat || 0) / servings,
      cholesterol: (reviewData.cholesterol || 0) / servings,
      sodium: Math.round((reviewData.sodium || 0) / servings),
      totalCarb: (reviewData.totalCarb || 0) / servings,
      dietaryFiber: (reviewData.dietaryFiber || 0) / servings,
      totalSugars: (reviewData.totalSugars || 0) / servings,
      addedSugars: (reviewData.addedSugars || 0) / servings,
      protein: (reviewData.protein || 0) / servings,
      vitaminD: (reviewData.vitaminD || 0) / servings,
      calcium: (reviewData.calcium || 0) / servings,
      iron: (reviewData.iron || 0) / servings,
      potassium: (reviewData.potassium || 0) / servings,
    };

    const tempIngredients: IngredientItem[] = (reviewData.structuredIngredients || []).map((structured: any) => ({
      id: Math.random().toString(36).substr(2, 5),
      name: structured.name,
      quantity: structured.quantity,
      unit: structured.unit,
      weightInGrams: structured.calculatedWeightGrams,
      waste: 0,
      nutrients: { ...reviewData, ...perServing }
    }));

    setLocalRecipe({
      ...localRecipe,
      ...reviewData,
      ...perServing, // Overwrites total values with divided values
      ingredients: [...localRecipe.ingredients, ...tempIngredients],
      servings: servings,
      suggestedServing: reviewData.servingSize || `${servings} servings`,
    });

    setReviewData(null);
    setParagraphInput('');
  };

  const downloadImage = (type: 'jpeg' | 'png') => {
    const labelElement = document.getElementById('active-editor-label');
    if (!labelElement) return;

    const width = 280;
    const height = (labelElement as HTMLElement).scrollHeight;
    const scale = 4;

    const canvas = document.createElement('canvas');
    canvas.width = width * scale;
    canvas.height = height * scale;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const styleBlock = `
      <style>
        * { font-family: 'Helvetica', 'Arial', sans-serif; box-sizing: border-box; -webkit-font-smoothing: antialiased; }
        .nutrition-fact-box { border: 1px solid black !important; padding: 12px !important; background: white !important; color: black !important; width: ${width}px !important; min-height: 720px !important; height: ${height}px !important; position: relative !important; display: block !important; margin: 0 !important; text-align: left !important; }
        .label-watermark-container { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center; align-items: center; opacity: 0.15; pointer-events: none; }
        .label-watermark-text { font-size: 32px; font-weight: 900; color: red; transform: rotate(-35deg); margin: 40px 0; }
        b { font-weight: 900 !important; }
      </style>
    `;

    const cleanClone = labelElement.cloneNode(true) as HTMLElement;
    cleanClone.querySelectorAll('i, svg, img').forEach(el => el.remove());
    cleanClone.style.transform = 'none';
    cleanClone.style.margin = '0';
    cleanClone.style.width = `${width}px`;

    const svgString = `
      <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
        <foreignObject width="100%" height="100%">
          <div xmlns="http://www.w3.org/1999/xhtml">
            ${styleBlock}
            ${cleanClone.outerHTML}
          </div>
        </foreignObject>
      </svg>
    `;

    const base64Svg = btoa(unescape(encodeURIComponent(svgString)));
    const img = new Image();
    img.onload = () => {
      ctx.fillStyle = "white";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL(`image/${type === 'jpeg' ? 'jpeg' : 'png'}`, 1.0);
      const link = document.createElement('a');
      link.download = `${localRecipe?.name.replace(/\s+/g, '_') || 'Nutrition_Label'}_Export.${type}`;
      link.href = dataUrl;
      link.click();
    };
    img.src = `data:image/svg+xml;base64,${base64Svg}`;
  };

  return (
    <div className="max-w-[1720px] mx-auto animate-in fade-in duration-500 pb-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase italic">Workspace</h2>
        <button onClick={() => { const name = prompt("Project Name:"); if(name) onAdd({ name }); }} className="px-6 py-2 bg-emerald-600 text-white font-black uppercase text-xs rounded-xl shadow-lg hover:bg-emerald-700 active:scale-95 transition-all">New Project</button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {recipes.map((r) => (
          <div key={r.id} className="bg-white rounded-2xl p-4 border hover:shadow-xl transition-all group overflow-hidden">
            <div className="aspect-[3/4] bg-slate-50 rounded-xl overflow-hidden mb-4 flex items-center justify-center relative">
               <div className="absolute inset-0 flex items-center justify-center transform scale-[0.22] origin-center">
                  <NutritionLabel data={r} userRole={userRole} />
               </div>
            </div>
            <h3 className="text-[11px] font-black text-slate-900 mb-3 truncate text-center uppercase tracking-tighter">{r.name}</h3>
            <button onClick={() => setEditingRecipe(r)} className="w-full py-2 bg-slate-900 text-white font-black uppercase text-[9px] rounded-lg hover:bg-black transition-colors">Open Project</button>
          </div>
        ))}
      </div>

      {localRecipe && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-white overflow-hidden">
           <div className="w-full h-full flex flex-col relative">
              
              {isBuilding && (
                <div className="absolute inset-0 z-[200] bg-slate-900/80 backdrop-blur-md flex flex-col items-center justify-center p-8 animate-in fade-in duration-300">
                   <div className="bg-white p-12 rounded-[3rem] shadow-2xl flex flex-col items-center max-w-md w-full text-center">
                      <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mb-8 relative">
                         <i className="fa-solid fa-microchip text-4xl text-emerald-600 animate-pulse"></i>
                         <div className="absolute inset-0 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                      </div>
                      <h3 className="text-2xl font-black uppercase italic mb-2 tracking-tight">Compliance Scan</h3>
                      <p className="text-slate-500 font-bold text-sm mb-8 leading-relaxed">Gemini AI is calculating regulatory data and formatting your label...</p>
                      <div className="w-full bg-slate-100 h-4 rounded-full overflow-hidden mb-3 shadow-inner">
                        <div className="h-full bg-emerald-500 transition-all duration-300 ease-out" style={{ width: `${progress}%` }}></div>
                      </div>
                      <div className="text-2xl font-black text-emerald-600">{Math.round(progress)}%</div>
                   </div>
                </div>
              )}

              <div className="px-8 py-3 border-b flex justify-between items-center bg-white shrink-0 shadow-sm z-20">
                 <div className="flex items-center gap-4">
                    <button onClick={() => setEditingRecipe(null)} className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-colors"><i className="fa-solid fa-arrow-left"></i></button>
                    <h2 className="text-lg font-black uppercase italic">{localRecipe.name}</h2>
                 </div>
                 <div className="flex items-center gap-4">
                    <button onClick={handleSaveChanges} className="px-8 py-3 bg-emerald-600 text-white font-black text-[10px] uppercase rounded-xl shadow-lg hover:bg-emerald-700 active:scale-95 transition-all">Save & Exit</button>
                 </div>
              </div>

              <div className="flex-1 flex overflow-hidden">
                 <div className="flex-1 p-8 bg-slate-50/50 flex flex-col overflow-hidden relative">
                    {reviewData && (
                      <div className="absolute inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-8">
                         <div className="bg-white w-full max-w-4xl rounded-[2.5rem] shadow-2xl p-10 animate-in zoom-in fade-in duration-300 flex flex-col max-h-full">
                            <h3 className="text-2xl font-black uppercase italic mb-2">Review AI Findings</h3>
                            <p className="text-slate-500 mb-8 font-medium">Confirm the servings per container. Values will be divided to calculate per-serving data.</p>
                            
                            <div className="grid grid-cols-2 gap-8 mb-8 overflow-hidden">
                               <div className="space-y-4">
                                  <div>
                                     <label className="text-[10px] font-black uppercase text-slate-400 block mb-2">Servings Per Container</label>
                                     <input type="number" min="1" className="w-full px-4 py-3 bg-slate-50 border rounded-xl font-black text-sm" value={reviewData.servingsPerContainer} onChange={(e) => setReviewData({...reviewData, servingsPerContainer: Math.max(1, Number(e.target.value))})} />
                                  </div>
                                  <div>
                                     <label className="text-[10px] font-black uppercase text-slate-400 block mb-2">Serving Size Text</label>
                                     <input type="text" className="w-full px-4 py-3 bg-slate-50 border rounded-xl font-black text-sm" value={reviewData.servingSize} onChange={(e) => setReviewData({...reviewData, servingSize: e.target.value})} />
                                  </div>
                               </div>
                               <div className="bg-slate-50 rounded-2xl p-6 overflow-y-auto no-scrollbar border flex flex-col">
                                  <h4 className="text-xs font-black uppercase text-slate-400 mb-4 shrink-0">Detected Ingredients</h4>
                                  <div className="space-y-3">
                                     {reviewData.structuredIngredients?.map((ing, i) => (
                                       <div key={i} className="flex justify-between items-center bg-white p-3 rounded-xl border shadow-sm">
                                          <span className="font-bold text-slate-700 text-sm">{ing.name}</span>
                                          <span className="text-xs font-black text-primary">{ing.quantity} {ing.unit}</span>
                                       </div>
                                     ))}
                                  </div>
                               </div>
                            </div>

                            <div className="flex gap-4 mt-auto shrink-0">
                               <button onClick={() => setReviewData(null)} className="flex-1 py-4 bg-slate-100 text-slate-500 font-black uppercase text-xs rounded-xl hover:bg-slate-200">Cancel</button>
                               <button onClick={finalizeReview} className="flex-[2] py-4 bg-emerald-600 text-white font-black uppercase text-xs rounded-xl shadow-xl shadow-emerald-500/20 hover:bg-emerald-700">Apply to Project</button>
                            </div>
                         </div>
                      </div>
                    )}

                    <div className="bg-white p-8 rounded-[2rem] border shadow-md flex-1 flex flex-col overflow-hidden">
                       <div className="grid grid-cols-2 gap-6 mb-6 shrink-0">
                          <div>
                            <label className="text-[10px] font-black uppercase text-slate-400 mb-2 block">Product Name</label>
                            <input type="text" className="w-full px-4 py-3 bg-slate-50 border rounded-xl font-black text-sm" value={localRecipe.name} onChange={(e) => setLocalRecipe({...localRecipe, name: e.target.value})} />
                          </div>
                          <div>
                            <label className="text-[10px] font-black uppercase text-slate-400 mb-2 block">Serving Yield</label>
                            <input type="text" className="w-full px-4 py-3 bg-slate-50 border rounded-xl font-black text-sm" value={localRecipe.suggestedServing} onChange={(e) => setLocalRecipe({...localRecipe, suggestedServing: e.target.value})} />
                          </div>
                       </div>
                       
                       <label className="text-[10px] font-black uppercase text-slate-400 mb-2 block shrink-0">Ingredients List (Paste Text)</label>
                       <textarea 
                         className="flex-1 w-full p-6 bg-slate-50 border rounded-2xl outline-none focus:ring-4 focus:ring-emerald-500/10 font-bold text-base leading-relaxed shadow-inner resize-none mb-6" 
                         placeholder="Paste your ingredients and amounts here, e.g. 2 cups flour, 1 tsp salt..." 
                         value={paragraphInput} 
                         onChange={(e) => setParagraphInput(e.target.value)} 
                       />
                       
                       <button onClick={handleBuildRecipe} disabled={isBuilding || !paragraphInput.trim()} className="w-full py-5 bg-emerald-600 text-white font-black text-sm uppercase rounded-2xl shadow-xl hover:bg-emerald-700 transition-all active:scale-95 shrink-0">
                         Generate Compliance Data
                       </button>
                    </div>
                 </div>

                 <div className="w-[380px] bg-white border-l p-8 flex flex-col items-center shadow-xl shrink-0 overflow-hidden relative">
                    <h3 className="text-xs font-black uppercase italic mb-6 shrink-0 tracking-widest text-slate-400">Compliance Preview</h3>
                    
                    <div className="flex-1 w-full overflow-y-auto no-scrollbar border rounded-2xl p-6 bg-slate-100/50 flex flex-col items-center min-h-0">
                       <div className="flex flex-col items-center origin-top transform scale-[0.45] mb-[-396px] flex-shrink-0" id="active-editor-label-container">
                          <NutritionLabel id="active-editor-label" data={localRecipe} userRole={userRole} />
                       </div>
                    </div>

                    <div className="w-full space-y-3 pt-6 border-t mt-6 shrink-0">
                       <div className="grid grid-cols-2 gap-3">
                         <button onClick={() => downloadImage('jpeg')} className="py-4 bg-emerald-600 text-white font-black uppercase text-[10px] rounded-xl flex items-center justify-center gap-2 shadow-md hover:bg-emerald-700 active:scale-95 transition-all"><i className="fa-solid fa-image"></i> JPG</button>
                         <button onClick={() => downloadImage('png')} className="py-4 bg-emerald-500 text-white font-black uppercase text-[10px] rounded-xl flex items-center justify-center gap-2 shadow-md hover:bg-emerald-600 active:scale-95 transition-all"><i className="fa-solid fa-image"></i> PNG</button>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};
