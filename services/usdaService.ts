
const API_KEY = 'ciAydZ195koGuta8db74yku7RzgrWFZByGGBQB8i';
const BASE_URL = 'https://api.nal.usda.gov/fdc/v1';

export interface USDAPortion {
  unit: string;
  gramEquivalent: number;
}

export interface USDAFoodResult {
  fdcId: number;
  description: string;
  foodNutrients: any[];
  foodCategory?: string;
  dataType?: string;
  portions?: USDAPortion[];
}

export const searchUSDAFoods = async (query: string): Promise<USDAFoodResult[]> => {
  try {
    const url = `${BASE_URL}/foods/search?query=${encodeURIComponent(query)}&dataType=Foundation,Survey%20(FNDDS)&pageSize=25&api_key=${API_KEY}`;
    const response = await fetch(url);
    if (!response.ok) return [];
    const data = await response.json();
    return data.foods || [];
  } catch (err) {
    console.error('USDA API Error:', err);
    return [];
  }
};

export const getUSDAFoodDetails = async (fdcId: number): Promise<USDAFoodResult | null> => {
  try {
    const url = `${BASE_URL}/food/${fdcId}?api_key=${API_KEY}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("USDA Detail Error");
    const data = await response.json();

    // Portions are critical for mapping "1 cup" or "1 Large Egg" to a specific weight
    // USDA uses 'gramWeight' in Detail calls
    const portions: USDAPortion[] = (data.foodPortions || []).map((p: any) => ({
      unit: p.measureUnit?.name || p.modifier || 'portion',
      gramEquivalent: p.gramWeight || 0
    }));

    // Standard fallback
    if (!portions.find(p => p.unit.toLowerCase() === 'gram')) {
      portions.push({ unit: 'gram', gramEquivalent: 1 });
    }

    return {
      fdcId: data.fdcId,
      description: data.description,
      foodNutrients: data.foodNutrients || [],
      foodCategory: data.foodCategory?.description || data.foodCategory,
      dataType: data.dataType,
      portions
    };
  } catch (err) {
    console.error('USDA Details Error:', err);
    return null;
  }
};

export const mapNutrients = (foodNutrients: any[]) => {
  const map: any = {
    calories: 0, totalFat: 0, saturatedFat: 0, transFat: 0, cholesterol: 0,
    sodium: 0, totalCarb: 0, dietaryFiber: 0, totalSugars: 0, addedSugars: 0,
    protein: 0, vitaminD: 0, calcium: 0, iron: 0, potassium: 0
  };
  
  foodNutrients.forEach(n => {
    const id = n.nutrient?.id || n.nutrientId;
    const name = (n.nutrientName || n.nutrient?.name || '').toLowerCase();
    const amount = n.value || n.amount || 0;

    // Nutrient IDs: 1008 = Energy (kcal), 1003 = Protein, 1004 = Fat, 1005 = Carbohydrate
    if (id === 1008 || id === 208 || name === 'energy') map.calories = amount;
    if (id === 1004 || id === 204 || name.includes('total lipid')) map.totalFat = amount;
    if (id === 1258 || id === 606 || name.includes('saturated')) map.saturatedFat = amount;
    if (id === 1257 || id === 605 || name.includes('trans')) map.transFat = amount;
    if (id === 1253 || id === 601 || name.includes('cholesterol')) map.cholesterol = amount;
    if (id === 1093 || id === 307 || name === 'sodium') map.sodium = amount;
    if (id === 1005 || id === 205 || name.includes('carbohydrate, by difference')) map.totalCarb = amount;
    if (id === 1079 || id === 291 || name.includes('fiber, total dietary')) map.dietaryFiber = amount;
    if (id === 2000 || id === 269 || name.includes('sugars, total')) map.totalSugars = amount;
    if (id === 1235 || name.includes('added sugar')) map.addedSugars = amount;
    if (id === 1003 || id === 203 || name === 'protein') map.protein = amount;
    if (id === 1114 || id === 328 || name.includes('vitamin d')) map.vitaminD = amount;
    if (id === 1087 || id === 301 || name === 'calcium') map.calcium = amount;
    if (id === 1089 || id === 303 || name === 'iron') map.iron = amount;
    if (id === 1092 || id === 306 || name === 'potassium') map.potassium = amount;
  });
  
  return map;
};
