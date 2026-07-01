import React from 'react';
import { Flame, Plus } from 'lucide-react';

export default function Home({ onSnapClick }) {
  return (
    <div className="p-6 h-full overflow-y-auto pb-32">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-lg text-gray-400 font-normal">Chào buổi sáng,</h2>
          <h1 className="text-3xl font-bold text-gradient mt-1">Nguyễn Khang</h1>
        </div>
        <div className="w-12 h-12 rounded-full chili-gradient overflow-hidden border-2 border-[#170B0E] flex justify-center items-center text-2xl shadow-[0_0_15px_rgba(255,90,31,0.5)]">
          🌶️
        </div>
      </header>

      {/* Calorie Ring */}
      <div className="glass-panel p-8 text-center mb-8 relative">
        <div className="w-52 h-52 mx-auto rounded-full bg-[conic-gradient(var(--color-chili)_65%,rgba(255,255,255,0.1)_0)] flex justify-center items-center shadow-[0_0_30px_rgba(255,90,31,0.2)] relative">
          <div className="w-48 h-48 rounded-full bg-[#170B0E] flex flex-col justify-center items-center absolute">
            <Flame size={32} className="text-[#FFB93C] mb-2" />
            <h2 className="text-4xl font-bold m-0 tracking-tight text-white">1,250</h2>
            <p className="text-gray-400 text-sm mt-1">/ 2,000 Kcal</p>
          </div>
        </div>
        <p className="mt-6 text-sm text-gray-400">Bạn còn <span className="text-[#FF5A1F] font-bold">750 Kcal</span> cho hôm nay. Chụp bữa trưa ngay nào!</p>
      </div>

      {/* Macros */}
      <div className="flex gap-4 mb-8">
        {[
          { label: 'Đạm', value: '45', max: '120g', color: 'text-red-400' },
          { label: 'Tinh bột', value: '150', max: '200g', color: 'text-blue-400' },
          { label: 'Béo', value: '30', max: '50g', color: 'text-yellow-400' }
        ].map((m, i) => (
          <div key={i} className="glass-panel flex-1 py-4 text-center">
            <h4 className={`text-xs uppercase tracking-wider mb-2 font-semibold ${m.color}`}>{m.label}</h4>
            <p className="font-bold text-lg">{m.value}<span className="text-xs text-gray-500 font-normal">/{m.max}</span></p>
          </div>
        ))}
      </div>

      {/* Gợi ý món Việt */}
      <div className="flex justify-between items-end mb-4">
        <h3 className="text-xl font-bold">Gợi ý Ăn trưa 🇻🇳</h3>
        <span className="text-xs text-[#FF2E7E] cursor-pointer">Xem tất cả</span>
      </div>

      <div className="glass-panel p-3 flex items-center gap-4 cursor-pointer hover:bg-white/10 transition-colors">
        <div className="w-16 h-16 rounded-xl bg-gray-800 overflow-hidden shrink-0">
          <img src="https://images.unsplash.com/photo-1585032226651-759b368d7246?w=200&q=80" alt="Phở" className="w-full h-full object-cover" />
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-md mb-1">Phở Bò (Nước trong)</h4>
          <p className="text-gray-400 text-xs">350 Kcal • Chú ý nước béo</p>
        </div>
        <button className="chili-gradient text-white w-8 h-8 rounded-full flex justify-center items-center font-bold hover:scale-110 transition-transform">
          <Plus size={18} />
        </button>
      </div>
    </div>
  );
}

