
import React from 'react';
import { IngredientAnalysis } from '../types';

interface NutritionLabelProps {
  data: Partial<IngredientAnalysis> & { name?: string };
  userRole?: string;
  className?: string;
  id?: string;
}

export const NutritionLabel: React.FC<NutritionLabelProps> = ({ data, userRole = 'Guest', className = '', id }) => {
  const isGuest = userRole === 'Guest';

  const dv = (val: number, ref: number) => {
    if (!val || !ref) return 0;
    return Math.round((val / ref) * 100);
  };

  const formatVal = (val: any) => {
    if (val === undefined || val === null || isNaN(val)) return '0';
    return typeof val === 'number' ? val.toFixed(val < 1 && val > 0 ? 1 : 0) : val;
  };

  const productName = data.name || 'Product';
  const displayServingSize = data.servingSize || `1 serving (${productName})`;

  return (
    <div 
      id={id}
      className={`nutrition-fact-box bg-white p-3 text-slate-900 select-none ${className}`} 
      style={{ 
        color: 'black', 
        backgroundColor: 'white', 
        width: '280px', 
        minHeight: '720px', 
        boxSizing: 'border-box',
        fontFamily: 'Helvetica, Arial, sans-serif',
        display: 'block',
        border: '1px solid black',
        textAlign: 'left'
      }}
    >
      {isGuest && (
        <div className="label-watermark-container" style={{ opacity: 0.1, pointerEvents: 'none', position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
          <div className="label-watermark-text" style={{ fontSize: '32px', color: 'red', fontWeight: 900, transform: 'rotate(-35deg)', margin: '40px 0' }}>DRAFT</div>
          <div className="label-watermark-text" style={{ fontSize: '32px', color: 'red', fontWeight: 900, transform: 'rotate(-35deg)', margin: '40px 0' }}>PREVIEW</div>
        </div>
      )}
      
      <div style={{ borderBottom: '12px solid black', paddingBottom: '4px', marginBottom: '4px' }}>
        <h2 style={{ fontSize: '32px', fontWeight: 900, lineHeight: '0.85', textTransform: 'uppercase', textAlign: 'center', margin: '8px 0 4px 0', letterSpacing: '-0.05em' }}>Nutrition Facts</h2>
      </div>
      
      <div style={{ borderBottom: '6px solid black', fontSize: '12px', lineHeight: '1.2', paddingBottom: '4px', marginBottom: '4px' }}>
        <div style={{ fontWeight: 700 }}>{data.servingsPerContainer || 1} servings per container</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 900, fontSize: '16px', marginTop: '2px' }}>
          <span>Serving size</span>
          <span>{displayServingSize}</span>
        </div>
      </div>

      <div style={{ borderBottom: '12px solid black', padding: '4px 0', marginBottom: '4px' }}>
        <div style={{ fontSize: '10px', fontWeight: 900 }}>Amount per serving</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span style={{ fontSize: '24px', fontWeight: 900, letterSpacing: '-0.05em' }}>Calories</span>
          <span style={{ fontSize: '42px', fontWeight: 900, lineHeight: '1', letterSpacing: '-0.05em' }}>{formatVal(data.calories)}</span>
        </div>
      </div>

      <div style={{ fontSize: '10px', borderBottom: '1px solid black', paddingBottom: '2px', marginBottom: '4px', textAlign: 'right', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.05em' }}>
        % Daily Value*
      </div>

      <div style={{ borderBottom: '1px solid black', padding: '4px 0', display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
         <span><span style={{ fontWeight: 900 }}>Total Fat</span> <b>{formatVal(data.totalFat)}g</b></span>
         <span style={{ fontWeight: 900 }}>{dv(data.totalFat || 0, 78)}%</span>
      </div>
      <div style={{ borderBottom: '1px solid black', padding: '4px 0 4px 16px', display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
         <span>Saturated Fat <b>{formatVal(data.saturatedFat)}g</b></span>
         <span style={{ fontWeight: 900 }}>{dv(data.saturatedFat || 0, 20)}%</span>
      </div>
      <div style={{ borderBottom: '1px solid black', padding: '4px 0 4px 16px', display: 'flex', justifyContent: 'space-between', fontSize: '14px', fontStyle: 'italic' }}>
         <span>Trans Fat <b>{formatVal(data.transFat)}g</b></span>
      </div>

      <div style={{ borderBottom: '1px solid black', padding: '4px 0', display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
         <span><span style={{ fontWeight: 900 }}>Cholesterol</span> <b>{formatVal(data.cholesterol)}mg</b></span>
         <span style={{ fontWeight: 900 }}>{dv(data.cholesterol || 0, 300)}%</span>
      </div>
      <div style={{ borderBottom: '1px solid black', padding: '4px 0', display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
         <span><span style={{ fontWeight: 900 }}>Sodium</span> <b>{formatVal(data.sodium)}mg</b></span>
         <span style={{ fontWeight: 900 }}>{dv(data.sodium || 0, 2300)}%</span>
      </div>

      <div style={{ borderBottom: '1px solid black', padding: '4px 0', display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
         <span><span style={{ fontWeight: 900 }}>Total Carbohydrate</span> <b>{formatVal(data.totalCarb)}g</b></span>
         <span style={{ fontWeight: 900 }}>{dv(data.totalCarb || 0, 275)}%</span>
      </div>
      <div style={{ borderBottom: '1px solid black', padding: '4px 0 4px 16px', display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
         <span>Dietary Fiber <b>{formatVal(data.dietaryFiber)}g</b></span>
         <span style={{ fontWeight: 900 }}>{dv(data.dietaryFiber || 0, 28)}%</span>
      </div>
      <div style={{ borderBottom: '1px solid black', padding: '4px 0 4px 16px', display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
         <span>Total Sugars <b>{formatVal(data.totalSugars)}g</b></span>
      </div>
      <div style={{ borderBottom: '1px solid black', padding: '4px 0 4px 32px', display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
         <span>Includes <b>{formatVal(data.addedSugars)}g</b> Added Sugars</span>
         <span style={{ fontWeight: 900 }}>{dv(data.addedSugars || 0, 50)}%</span>
      </div>

      <div style={{ borderBottom: '6px solid black', padding: '4px 0', display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
         <span><span style={{ fontWeight: 900 }}>Protein</span> <b>{formatVal(data.protein)}g</b></span>
      </div>

      <div style={{ borderBottom: '1px solid #cbd5e1', padding: '4px 0', display: 'flex', justifyContent: 'space-between', fontSize: '11px' }}>
         <span>Vitamin D <b>{formatVal(data.vitaminD)}mcg</b></span>
         <span>{dv(data.vitaminD || 0, 20)}%</span>
      </div>
      <div style={{ borderBottom: '1px solid #cbd5e1', padding: '4px 0', display: 'flex', justifyContent: 'space-between', fontSize: '11px' }}>
         <span>Calcium <b>{formatVal(data.calcium)}mg</b></span>
         <span>{dv(data.calcium || 0, 1300)}%</span>
      </div>
      <div style={{ borderBottom: '1px solid #cbd5e1', padding: '4px 0', display: 'flex', justifyContent: 'space-between', fontSize: '11px' }}>
         <span>Iron <b>{formatVal(data.iron)}mg</b></span>
         <span>{dv(data.iron || 0, 18)}%</span>
      </div>
      <div style={{ borderBottom: '6px solid black', padding: '4px 0', display: 'flex', justifyContent: 'space-between', fontSize: '11px' }}>
         <span>Potassium <b>{formatVal(data.potassium)}mg</b></span>
         <span>{dv(data.potassium || 0, 4700)}%</span>
      </div>

      <div style={{ fontSize: '10px', lineHeight: '1.15', paddingTop: '8px', fontWeight: 500, fontStyle: 'italic' }}>
        * The % Daily Value (DV) tells you how much a nutrient in a serving of food contributes to a daily diet. 2,000 calories a day is used for general nutrition advice.
      </div>
    </div>
  );
};
