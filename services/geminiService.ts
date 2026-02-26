import { GoogleGenAI, Type } from "@google/genai";
import { IngredientAnalysis } from "../types.ts";

export interface EnhancedAnalysis extends IngredientAnalysis {
  structuredIngredients: any[];
  calculationAudit?: string;
}

export const analyzeIngredients = async (ingredientsText: string): Promise<EnhancedAnalysis> => {
  // Use window.process.env.API_KEY as a fallback if not bundled
  const apiKey = process.env.GEMINI_API_KEY || '';
  const ai = new GoogleGenAI({ apiKey: apiKey });
  
  const systemInstruction = `You are a Senior Regulatory Food Scientist. Generate a 100% accurate, FDA-compliant nutrition label analysis.
  MANDATORY FDA NUTRIENTS (2024 Standards): Calories, Total Fat, Saturated Fat, Trans Fat, Cholesterol, Sodium, Total Carb, Dietary Fiber, Total Sugars, Added Sugars, Protein, Vitamin D (mcg), Calcium (mg), Iron (mg), Potassium (mg).
  ROUNDING RULES: Calories >50 to nearest 10; Macros >5g to nearest 1g; Sodium >140mg to nearest 10mg. 
  CALORIE VALIDATION: Calories must equal (Fat*9)+(Carb*4)+(Protein*4) approximately.
  Return valid JSON. Use your extensive scientific knowledge of ingredient weights, densities, and USDA standard reference data to calculate values precisely.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-pro-preview',
      contents: `Scientific nutritional analysis for these ingredients: ${ingredientsText}`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            calories: { type: Type.NUMBER },
            servingSize: { type: Type.STRING },
            servingsPerContainer: { type: Type.NUMBER },
            totalFat: { type: Type.NUMBER },
            saturatedFat: { type: Type.NUMBER },
            transFat: { type: Type.NUMBER },
            cholesterol: { type: Type.NUMBER },
            sodium: { type: Type.NUMBER },
            totalCarb: { type: Type.NUMBER },
            dietaryFiber: { type: Type.NUMBER },
            totalSugars: { type: Type.NUMBER },
            addedSugars: { type: Type.NUMBER },
            protein: { type: Type.NUMBER },
            vitaminD: { type: Type.NUMBER },
            calcium: { type: Type.NUMBER },
            iron: { type: Type.NUMBER },
            potassium: { type: Type.NUMBER },
            calculationAudit: { type: Type.STRING },
            structuredIngredients: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  quantity: { type: Type.NUMBER },
                  unit: { type: Type.STRING },
                  calculatedWeightGrams: { type: Type.NUMBER }
                }
              }
            }
          },
          required: [
            "calories", "servingSize", "servingsPerContainer", "totalFat", "saturatedFat",
            "transFat", "cholesterol", "sodium", "totalCarb", "dietaryFiber", 
            "totalSugars", "addedSugars", "protein", "vitaminD", "calcium", "iron", "potassium"
          ],
        }
      },
    });

    const text = response.text;
    if (!text) throw new Error("The AI returned an empty response. Please try again with more detailed ingredient descriptions.");

    const json = JSON.parse(text);
    return json;
  } catch (error: any) {
    console.error("Critical Analysis Error:", error);
    throw new Error(error?.message || "Internal analysis service failure.");
  }
};