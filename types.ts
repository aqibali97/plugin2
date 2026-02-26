
export interface NutrientProfile {
  calories: number;
  totalFat: number;
  saturatedFat: number;
  transFat: number;
  cholesterol: number;
  sodium: number;
  totalCarb: number;
  dietaryFiber: number;
  totalSugars: number;
  addedSugars: number;
  protein: number;
  vitaminD: number; // mcg
  calcium: number; // mg
  iron: number; // mg
  potassium: number; // mg
}

export interface IngredientItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  weightInGrams: number;
  waste: number;
  nutrients: NutrientProfile;
}

export interface IngredientAnalysis extends NutrientProfile {
  servingSize: string;
  servingsPerContainer: number;
  ingredientsList?: string[];
}

export interface LocalIngredientRecord extends NutrientProfile {
  id?: number;
  name: string;
  category: string;
  sourceFile?: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  value: string;
  price: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  image: string;
  description: string;
  basePrice: number;
  variants: ProductVariant[];
  status: 'Active' | 'Draft';
}
