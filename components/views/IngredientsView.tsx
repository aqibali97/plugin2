
import React, { useState, useEffect, useCallback } from 'react';
import { bulkAddIngredients, getStats, clearDatabase, searchIngredients } from '../../services/dbService';
import { LocalIngredientRecord } from '../../types';

export const IngredientsView: React.FC = () => {
  const [isImporting, setIsImporting] = useState(false);
  const [fileProgress, setFileProgress] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<LocalIngredientRecord[]>([]);
  const [statusMessage, setStatusMessage] = useState('');
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);
  const [filteredTotal, setFilteredTotal] = useState(0);

  const fetchData = useCallback(async (query: string, page: number) => {
    const { results, total } = await searchIngredients(query, page, pageSize);
    setSearchResults(results);
    setFilteredTotal(total);
    const stats = await getStats();
    setTotalCount(stats.count);
  }, [pageSize]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchData(searchQuery, currentPage);
    }, 200);
    return () => clearTimeout(timer);
  }, [searchQuery, currentPage, fetchData]);

  // Fix: Use correct property names according to NutrientProfile and return any for internal mapping
  const mapUsdaNutrients = (nutrients: any[]): any => {
    const result: any = { calories: 0, protein: 0, totalFat: 0, totalCarb: 0, sodium: 0, dietaryFiber: 0 };
    nutrients.forEach(n => {
      const id = n.nutrient?.id || n.nutrientId;
      const amount = n.amount || n.value || 0;
      const name = (n.nutrientName || n.nutrient?.name || '').toLowerCase();
      
      // Map Energy/Calories (IDs 1008 and 208 are standard Energy)
      if (id === 1008 || id === 208 || name.includes('energy')) result.calories = amount;
      if (id === 1003 || id === 203 || name.includes('protein')) result.protein = amount;
      if (id === 1004 || id === 204 || name.includes('total lipid')) result.totalFat = amount;
      if (id === 1005 || id === 205 || name.includes('carbohydrate')) result.totalCarb = amount;
      if (id === 1093 || id === 307 || name.includes('sodium')) result.sodium = amount;
      if (id === 1079 || id === 291 || name.includes('fiber')) result.dietaryFiber = amount;
    });
    return result;
  };

  const processJsonFile = async (file: File): Promise<void> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async (event) => {
        try {
          const text = event.target?.result as string;
          const json = JSON.parse(text);
          let items = Array.isArray(json) ? json : (json.FoundationFoods || [json]);
          
          setStatusMessage(`Processing ${items.length} records...`);
          const processed: LocalIngredientRecord[] = items.map((item: any) => {
            const nuts = item.foodNutrients ? mapUsdaNutrients(item.foodNutrients) : item;
            // Fix: Construct objects that follow LocalIngredientRecord interface exactly
            return {
              name: item.description || item.name || "Unknown Item",
              category: item.foodCategory?.description || item.category || 'Foundation',
              sourceFile: file.name,
              calories: Math.round(Number(nuts.calories) || 0),
              protein: Number(nuts.protein) || 0,
              totalFat: Number(nuts.totalFat || nuts.fat) || 0,
              totalCarb: Number(nuts.totalCarb || nuts.carbs) || 0,
              sodium: Number(nuts.sodium) || 0,
              dietaryFiber: Number(nuts.dietaryFiber || nuts.fiber) || 0,
              // Required fields from NutrientProfile
              saturatedFat: Number(nuts.saturatedFat) || 0,
              transFat: Number(nuts.transFat) || 0,
              cholesterol: Number(nuts.cholesterol) || 0,
              totalSugars: Number(nuts.totalSugars) || 0,
              addedSugars: Number(nuts.addedSugars) || 0,
              vitaminD: Number(nuts.vitaminD) || 0,
              calcium: Number(nuts.calcium) || 0,
              iron: Number(nuts.iron) || 0,
              potassium: Number(nuts.potassium) || 0,
            };
          });

          const BATCH_SIZE = 150;
          for (let i = 0; i < processed.length; i += BATCH_SIZE) {
            await bulkAddIngredients(processed.slice(i, i + BATCH_SIZE));
            setFileProgress(Math.round(((i + BATCH_SIZE) / processed.length) * 100));
          }
          resolve();
        } catch (e) { reject(e); }
      };
      reader.readAsText(file);
    });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setIsImporting(true);
    try {
      for (let i = 0; i < files.length; i++) {
        await processJsonFile(files[i]);
      }
      setStatusMessage("Import complete. All records indexed.");
      setCurrentPage(1);
      fetchData(searchQuery, 1);
    } catch (err) {
      console.error(err);
      setStatusMessage("Error parsing USDA file.");
    } finally {
      setTimeout(() => setIsImporting(false), 2000);
    }
  };

  const totalPages = Math.ceil(filteredTotal / pageSize);

  return (
    <div className="max-w-[1720px] mx-auto animate-in fade-in duration-500 pb-12">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-10 gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight uppercase italic flex items-center gap-3">
            <i className="fa-solid fa-building-columns text-primary"></i> Nutrient Archive
          </h2>
          <p className="text-slate-500 font-medium">
            Managed database: <span className="text-primary font-black">{totalCount.toLocaleString()}</span> records available.
          </p>
        </div>
        <div className="flex gap-4">
          <button onClick={async () => { if(confirm('Delete all records?')) { await clearDatabase(); fetchData('', 1); } }} className="px-6 py-3 bg-white border border-red-100 text-red-500 font-black rounded-xl text-[10px] uppercase">Flush Database</button>
          <label className="px-8 py-3 bg-slate-900 text-white font-black rounded-xl cursor-pointer hover:bg-black transition-all text-[10px] uppercase tracking-widest flex items-center gap-3 shadow-xl shadow-black/10">
            <i className="fa-solid fa-file-import"></i> Upload USDA JSON
            <input type="file" accept=".json" multiple className="hidden" onChange={handleFileUpload} disabled={isImporting} />
          </label>
        </div>
      </div>

      {isImporting && (
        <div className="mb-10 bg-white p-8 rounded-3xl border border-slate-100 shadow-xl overflow-hidden relative">
          <div className="flex justify-between items-center mb-4">
            <span className="text-[10px] font-black text-primary uppercase tracking-widest">{statusMessage}</span>
            <span className="text-xs font-black text-slate-900">{fileProgress}%</span>
          </div>
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-primary transition-all duration-300" style={{ width: `${fileProgress}%` }}></div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl overflow-hidden flex flex-col min-h-[600px]">
        <div className="p-6 bg-slate-50/50 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="relative w-full max-w-xl">
            <i className="fa-solid fa-magnifying-glass absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"></i>
            <input 
              type="text" 
              placeholder="Instant search by ingredient name..." 
              className="w-full pl-12 pr-6 py-4 bg-white border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-primary/10 font-black text-slate-800"
              value={searchQuery}
              onChange={(e) => {setSearchQuery(e.target.value); setCurrentPage(1);}}
            />
          </div>
          <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
            Showing <span className="text-slate-900">{searchResults.length}</span> of <span className="text-slate-900">{filteredTotal}</span> matches
          </div>
        </div>

        <div className="flex-1 overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
              <tr>
                <th className="px-8 py-5">Ingredient Name (Per 100g)</th>
                <th className="px-8 py-5">Energy (Kcal)</th>
                <th className="px-8 py-5">Macro Breakdown</th>
                <th className="px-8 py-5">Group</th>
                <th className="px-8 py-5">Origin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {searchResults.map((ing, i) => (
                <tr key={ing.id || i} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-5">
                    <div className="font-black text-slate-900 text-base group-hover:text-primary transition-colors leading-tight max-w-md truncate">{ing.name}</div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="text-xl font-black text-slate-900">{ing.calories} <span className="text-[9px] text-slate-400 uppercase">kcal</span></div>
                  </td>
                  <td className="px-8 py-5">
                    {/* Fix: Use correct property names for display based on LocalIngredientRecord */}
                    <div className="flex gap-4 text-[11px] font-black">
                       <span className="text-blue-600">P: {ing.protein}g</span>
                       <span className="text-amber-600">F: {ing.totalFat}g</span>
                       <span className="text-purple-600">C: {ing.totalCarb}g</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className="px-3 py-1 bg-slate-100 text-slate-500 rounded-lg text-[9px] font-black uppercase tracking-widest">{ing.category}</span>
                  </td>
                  <td className="px-8 py-5 text-[9px] font-black text-slate-300 uppercase truncate max-w-[120px]">
                    {ing.sourceFile || 'Indexed'}
                  </td>
                </tr>
              ))}
              {searchResults.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-40 text-center">
                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-200 text-3xl">
                      <i className="fa-solid fa-search"></i>
                    </div>
                    <p className="text-slate-300 font-black uppercase tracking-[0.3em] text-[10px]">No matches found in Archive.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="p-6 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
            <div className="flex gap-2">
              <button disabled={currentPage === 1} onClick={() => setCurrentPage(1)} className="px-4 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl font-black text-[10px] uppercase">First</button>
              <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => Math.max(1, p - 1))} className="px-6 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl font-black text-[10px] uppercase"><i className="fa-solid fa-chevron-left"></i></button>
            </div>
            
            <div className="flex items-center gap-2">
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Page</span>
               <div className="px-4 py-2 bg-slate-900 text-white rounded-lg font-black text-xs">{currentPage}</div>
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">of {totalPages}</span>
            </div>

            <div className="flex gap-2">
              <button disabled={currentPage >= totalPages} onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} className="px-6 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl font-black text-[10px] uppercase"><i className="fa-solid fa-chevron-right"></i></button>
              <button disabled={currentPage >= totalPages} onClick={() => setCurrentPage(totalPages)} className="px-4 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl font-black text-[10px] uppercase">Last</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
