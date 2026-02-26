
import React, { useState, useMemo, useEffect } from 'react';
import { analyzeIngredients, EnhancedAnalysis } from '../services/geminiService';
import { Recipe, UserRole } from '../App';
import { NutritionLabel } from './NutritionLabel';

interface LabellerToolProps {
  onSaveRecipe?: (recipe: Partial<Recipe>) => void;
  userRole?: UserRole;
  initialData?: EnhancedAnalysis | null;
}

export const LabellerTool: React.FC<LabellerToolProps> = ({ onSaveRecipe, userRole = 'Guest', initialData }) => {
  const [productName, setProductName] = useState('New Product');
  const [ingredients, setIngredients] = useState('');
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<EnhancedAnalysis | null>(initialData || null);
  const [yieldLoss, setYieldLoss] = useState(0);
  const [servings, setServings] = useState(1);

  useEffect(() => {
    let interval: any;
    if (loading) {
      setProgress(0);
      interval = setInterval(() => {
        setProgress(prev => (prev < 98 ? prev + 3 : prev));
      }, 100);
    } else {
      setProgress(100);
      return () => clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [loading]);

  useEffect(() => {
    if (result?.servingsPerContainer) {
      setServings(Math.max(1, result.servingsPerContainer));
    }
  }, [result]);

  const handleAnalyze = async () => {
    if (!ingredients.trim()) return;
    setLoading(true);
    try {
      const data = await analyzeIngredients(ingredients);
      setResult(data);
    } catch (err: any) {
      console.error(err);
      alert("Analysis failed. Please try a shorter ingredient list.");
    } finally {
      setLoading(false);
    }
  };

  const downloadImage = (type: 'jpeg' | 'png') => {
    const labelElement = document.getElementById('demo-label');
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
      link.download = `Professional_Label.${type}`;
      link.href = dataUrl;
      link.click();
    };
    img.src = `data:image/svg+xml;base64,${base64Svg}`;
  };

  const adjusted = useMemo(() => {
    if (!result) return null;
    const factor = 1 - (yieldLoss / 100);
    const divisor = Math.max(1, servings);
    
    // Explicitly divide every single nutrient by the divisor (servings)
    return {
      ...result,
      name: productName,
      servingsPerContainer: divisor,
      calories: Math.round(((result.calories || 0) / divisor) * factor),
      totalFat: ((result.totalFat || 0) / divisor) * factor,
      saturatedFat: ((result.saturatedFat || 0) / divisor) * factor,
      transFat: ((result.transFat || 0) / divisor) * factor,
      cholesterol: ((result.cholesterol || 0) / divisor) * factor,
      sodium: Math.round(((result.sodium || 0) / divisor) * factor),
      totalCarb: ((result.totalCarb || 0) / divisor) * factor,
      dietaryFiber: ((result.dietaryFiber || 0) / divisor) * factor,
      totalSugars: ((result.totalSugars || 0) / divisor) * factor,
      addedSugars: ((result.addedSugars || 0) / divisor) * factor,
      protein: ((result.protein || 0) / divisor) * factor,
      vitaminD: ((result.vitaminD || 0) / divisor) * factor,
      calcium: ((result.calcium || 0) / divisor) * factor,
      iron: ((result.iron || 0) / divisor) * factor,
      potassium: ((result.potassium || 0) / divisor) * factor,
    };
  }, [result, yieldLoss, productName, servings]);

  return (
    <div className="max-w-[1720px] mx-auto flex flex-col h-[700px] animate-in fade-in duration-500 relative">
      
      {loading && (
        <div className="absolute inset-0 z-[100] bg-slate-900/80 backdrop-blur-md flex flex-col items-center justify-center p-8 rounded-[3rem] animate-in fade-in duration-300">
           <div className="bg-white p-12 rounded-[3rem] shadow-2xl flex flex-col items-center max-w-sm w-full text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 relative">
                 <i className="fa-solid fa-dna text-3xl text-primary animate-bounce"></i>
                 <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              </div>
              <h3 className="text-xl font-black uppercase italic mb-2 tracking-tight">Ingredient Analysis</h3>
              <p className="text-slate-500 font-bold text-xs mb-8 leading-relaxed">Processing nutritional density and rounding according to FDA standards...</p>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden mb-3">
                <div className="h-full bg-primary transition-all duration-300 ease-out" style={{ width: `${progress}%` }}></div>
              </div>
              <div className="text-xl font-black text-primary">{Math.round(progress)}%</div>
           </div>
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-8 items-stretch h-full overflow-hidden">
        <div className="flex-1 bg-white rounded-[2rem] shadow-2xl border flex flex-col p-8 overflow-hidden">
          <h3 className="text-xl font-black uppercase italic mb-6 shrink-0 text-slate-900">AI Labeller Studio</h3>
          <div className="space-y-6 flex-1 flex flex-col overflow-hidden">
             <div className="shrink-0">
                <label className="text-[10px] font-black uppercase text-slate-400 block mb-2">Product Name</label>
                <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-black text-sm outline-none focus:ring-4 focus:ring-primary/10 transition-all" value={productName} onChange={(e) => setProductName(e.target.value)} />
             </div>
             <div className="flex-1 flex flex-col relative group overflow-hidden">
                <label className="text-[10px] font-black uppercase text-slate-400 block mb-2">Ingredients & Measurements</label>
                <textarea 
                   className="flex-1 w-full p-6 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-primary/10 resize-none font-bold text-lg shadow-inner transition-all"
                   placeholder="e.g. 1 cup organic honey, 500g oats..."
                   value={ingredients}
                   onChange={(e) => setIngredients(e.target.value)}
                />
             </div>
          </div>
          <div className="mt-8 shrink-0">
            <button onClick={handleAnalyze} disabled={loading || !ingredients.trim()} className="w-full py-5 bg-primary text-white font-black text-sm uppercase rounded-2xl shadow-xl shadow-primary/20 hover:bg-primaryDark active:scale-95 disabled:opacity-40 transition-all">Generate Professional Label</button>
          </div>
        </div>

        <div className="w-full lg:w-[360px] bg-slate-900 rounded-[2rem] p-8 flex flex-col items-center shadow-2xl shrink-0 overflow-hidden">
           <h3 className="text-[10px] font-black uppercase italic mb-6 shrink-0 text-slate-500 tracking-widest">Live Preview</h3>
           
           <div className="flex-1 w-full overflow-y-auto no-scrollbar flex flex-col items-center border border-white/10 rounded-2xl bg-white/5 p-6 min-h-0">
             <div id="demo-label-container" className="bg-white p-1 border shadow-2xl transform origin-top scale-[0.45] mb-[-396px] shrink-0">
               {adjusted ? (
                 <NutritionLabel id="demo-label" data={adjusted as any} userRole={userRole} />
               ) : (
                 <div className="w-[280px] h-[720px] bg-slate-800 flex flex-col items-center justify-center text-slate-600 border border-white/5">
                    <i className="fa-solid fa-file-invoice text-4xl mb-4"></i>
                    <span className="text-[9px] font-black uppercase tracking-widest">Ready for analysis</span>
                 </div>
               )}
             </div>
           </div>

           {adjusted && (
              <div className="w-full space-y-3 pt-8 mt-auto shrink-0">
                 <div className="grid grid-cols-2 gap-3">
                   <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                      <div className="text-[9px] font-black uppercase text-slate-400 mb-2">Servings</div>
                      <input type="number" min="1" value={servings} onChange={(e) => setServings(Math.max(1, parseInt(e.target.value) || 1))} className="w-full bg-transparent border-b border-white/20 text-white font-black text-sm outline-none" />
                   </div>
                   <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                      <div className="text-[9px] font-black uppercase text-slate-400 mb-2">Yield Loss {yieldLoss}%</div>
                      <input type="range" min="0" max="30" value={yieldLoss} onChange={(e) => setYieldLoss(parseInt(e.target.value))} className="w-full accent-primary h-1" />
                   </div>
                 </div>
                 <div className="grid grid-cols-2 gap-3">
                   <button onClick={() => downloadImage('jpeg')} className="py-3 bg-white/10 text-white font-black uppercase text-[9px] rounded-xl hover:bg-white/20 transition-all flex items-center justify-center gap-2"><i className="fa-solid fa-image"></i> JPG</button>
                   <button onClick={() => downloadImage('png')} className="py-3 bg-primary text-white font-black uppercase text-[9px] rounded-xl hover:bg-primaryDark transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2"><i className="fa-solid fa-image"></i> PNG</button>
                 </div>
              </div>
           )}
        </div>
      </div>
    </div>
  );
};
