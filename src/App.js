import React, { useState } from 'react';
import "./App.css"

const GlobalFuelCalculator = () => {
  const [distance, setDistance] = useState('');
  const [efficiency, setEfficiency] = useState('');
  const [price, setPrice] = useState('');
  const [currency, setCurrency] = useState('INR'); // Default to Rupees
  const [results, setResults] = useState(null);

  const symbols = {
    USD: { sign: '$', unit: 'Gallon', dist: 'Mile' },
    INR: { sign: '₹', unit: 'Liter', dist: 'KM' }
  };

  const calculate = (e) => {
    e.preventDefault();
    const d = parseFloat(distance);
    const eff = parseFloat(efficiency);
    const p = parseFloat(price);

    if (d > 0 && eff > 0 && p > 0) {
      const fuelNeeded = d / eff;
      const totalCost = fuelNeeded * p;
      
      // LOGIC: Price per single KM or Mile
      // If fuel is ₹100/L and you get 20km/L, cost per km is 100 / 20 = ₹5
      const pricePerKm = p / eff;

      setResults({
        fuel: fuelNeeded.toFixed(2),
        cost: totalCost.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
        pricePerUnitDist: pricePerKm.toFixed(2)
      });
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-3xl shadow-2xl border border-gray-100">
      <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-black text-gray-800">Fuel Trip Pro</h2>
            <p>By Kaizu</p>
          </div>
        <div className="flex bg-gray-100 p-1 rounded-xl">
          {['INR', 'USD'].map((curr) => (
            <button
              key={curr}
              onClick={() => { setCurrency(curr); setResults(null); }}
              className={`px-4 py-1 rounded-lg text-xs font-bold transition ${
                currency === curr ? 'bg-white shadow-sm text-blue-600' : 'text-gray-400'
              }`}
            >
              {curr}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={calculate} className="space-y-4">
        <div>
          <label className="text-xs font-bold text-gray-400 uppercase">Distance ({symbols[currency].dist}s)</label>
          <input
            type="number" value={distance} onChange={(e) => setDistance(e.target.value)}
            className="w-full p-3 bg-gray-50 rounded-xl mt-1 outline-none focus:ring-2 focus:ring-blue-500"
            placeholder={`Total ${symbols[currency].dist}s`} required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-gray-400 uppercase tracking-tighter">
              Mileage ({symbols[currency].dist[0]}/{symbols[currency].unit[0]})
            </label>
            <input
              type="number" step="0.1" value={efficiency} onChange={(e) => setEfficiency(e.target.value)}
              className="w-full p-3 bg-gray-50 rounded-xl mt-1 outline-none"
              placeholder="e.g. 15" required
            />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-400 uppercase tracking-tighter">
              Price (Per {symbols[currency].unit})
            </label>
            <input
              type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)}
              className="w-full p-3 bg-gray-50 rounded-xl mt-1 outline-none"
              placeholder="95.00" required
            />
          </div>
        </div>

        <button className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition">
          Calculate Expense
        </button>
      </form>

      {results && (
        <div className="mt-8 space-y-3">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-5 rounded-2xl text-white shadow-lg text-center">
            <p className="text-xs opacity-80 font-bold uppercase tracking-widest">Estimated Trip Cost</p>
            <p className="text-4xl font-black p">{symbols[currency].sign}{results.cost}</p>
          </div>
          
          <div className="flex gap-3">
            <div className="flex-1 bg-gray-50 p-4 rounded-2xl text-center">
              <p className="text-[10px] text-gray-400 font-bold uppercase">Fuel Needed</p>
              <p className="text-lg font-bold text-gray-800">
                {results.fuel} <span className="text-xs font-normal">{symbols[currency].unit[0]}</span>
              </p>
            </div>
            
            {/* UPDATED: Displays Fuel Price per KM/Mile */}
            <div className="flex-1 bg-gray-50 p-4 rounded-2xl text-center">
              <p className="text-[10px] text-gray-400 font-bold uppercase">Price Per {symbols[currency].dist}</p>
              <p className="text-lg font-bold text-gray-800">
                {symbols[currency].sign}{results.pricePerUnitDist}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GlobalFuelCalculator;