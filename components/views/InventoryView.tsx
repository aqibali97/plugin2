
import React from 'react';

export const InventoryView: React.FC = () => {
  const stock = [
    { item: 'Organic Honey (5kg)', level: 85, status: 'In Stock', location: 'Warehouse A' },
    { item: 'Almond Flour (25kg)', level: 12, status: 'Low Stock', location: 'Kitchen Pantry' },
    { item: 'Chocolate Chips (10kg)', level: 45, status: 'In Stock', location: 'Cold Storage' },
    { item: 'Eco-Friendly Packaging Box', level: 5, status: 'Critical', location: 'Warehouse B' },
    { item: 'Natural Vanilla Extract', level: 60, status: 'In Stock', location: 'Pantry' },
  ];

  return (
    <div className="animate-in slide-in-from-bottom-2 duration-300">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Inventory Management</h2>
          <p className="text-slate-500 text-sm">Track raw materials, packaging, and finished goods.</p>
        </div>
        <div className="flex gap-2">
           <button className="px-4 py-2 border border-slate-200 text-slate-600 font-bold rounded-lg hover:bg-slate-50 text-sm">Download Report</button>
           <button className="px-4 py-2 bg-primary text-white font-bold rounded-lg hover:bg-primaryDark transition-all text-sm">Add Item</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
              <tr>
                <th className="px-6 py-4">Item Name</th>
                <th className="px-6 py-4">Stock Level</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {stock.map((s, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-700">{s.item}</div>
                    <div className="text-[10px] text-slate-400">{s.location}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full ${s.level < 20 ? 'bg-red-500' : s.level < 50 ? 'bg-amber-500' : 'bg-primary'}`} style={{ width: `${s.level}%` }}></div>
                      </div>
                      <span className="text-xs font-bold text-slate-500">{s.level}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-black uppercase ${
                      s.status === 'In Stock' ? 'text-green-600' :
                      s.status === 'Low Stock' ? 'text-amber-600' : 'text-red-600'
                    }`}>
                      {s.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-slate-400 hover:text-slate-600"><i className="fa-solid fa-ellipsis-vertical"></i></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 rounded-2xl p-6 text-white">
            <h4 className="font-bold mb-4">Stock Insights</h4>
            <div className="space-y-4">
               <div className="flex items-start gap-3">
                  <div className="p-2 bg-red-500/20 text-red-400 rounded-lg"><i className="fa-solid fa-triangle-exclamation"></i></div>
                  <div>
                    <p className="text-sm font-bold">2 Items Critical</p>
                    <p className="text-xs text-slate-400">Packaging Boxes and Almond Flour need immediate reorder.</p>
                  </div>
               </div>
               <div className="flex items-start gap-3">
                  <div className="p-2 bg-primary/20 text-primary rounded-lg"><i className="fa-solid fa-truck-fast"></i></div>
                  <div>
                    <p className="text-sm font-bold">Incoming Shipment</p>
                    <p className="text-xs text-slate-400">50kg Organic Flour arriving tomorrow by 2 PM.</p>
                  </div>
               </div>
            </div>
            <button className="mt-6 w-full py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-lg transition-colors border border-white/10">Reorder All Low Items</button>
          </div>
        </div>
      </div>
    </div>
  );
};
