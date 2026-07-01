import React from 'react';
import { ChevronLeft, Share2, Download } from 'lucide-react';

export default function ViralShare({ result, onBack }) {
  if (!result) return null;

  const macros = [
    { icon: '🥩', label: 'Đạm', value: result.macros.protein },
    { icon: '🍚', label: 'Tinh bột', value: result.macros.carbs },
    { icon: '🥑', label: 'Béo', value: result.macros.fat },
  ];

  return (
    <div className="p-6 h-full flex flex-col bg-[#170B0E] overflow-y-auto pb-32">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-white/10 transition-colors">
          <ChevronLeft size={28} className="text-white" />
        </button>
        <h2 className="text-xl font-bold tracking-wide">Kết quả AI</h2>
        <div className="w-10"></div> {/* spacer */}
      </div>

      {/* The Viral Card */}
      <div id="share-card" className="chili-gradient p-6 pt-10 rounded-[2rem] mb-8 relative overflow-visible shadow-[0_20px_50px_rgba(255,90,31,0.35)] border-4 border-[#170B0E]">
        {/* Brand row */}
        <div className="absolute top-4 left-6 flex items-center gap-2">
          <span className="text-lg">🌶️</span>
          <span className="text-white font-black text-sm tracking-[0.15em] uppercase drop-shadow-md">CaloViva</span>
        </div>

        {/* Circular food sticker photo */}
        <div className="w-36 h-36 mx-auto rounded-full overflow-hidden border-4 border-white shadow-[0_10px_25px_rgba(0,0,0,0.35)] mb-4 mt-4">
          <img src="https://images.unsplash.com/photo-1698246726880-bfd6c659e54f?q=80&w=600&auto=format&fit=crop" alt="Food" className="w-full h-full object-cover" />
        </div>

        {/* Info */}
        <div className="text-center relative z-10 mb-6">
          <h1 className="text-2xl font-black mb-1 tracking-tight text-white drop-shadow-md">{result.name}</h1>
          <div className="flex justify-center items-baseline gap-2 text-white">
            <span className="text-5xl font-black leading-none drop-shadow-md">{result.calories}</span>
            <span className="text-lg font-bold">Kcal</span>
          </div>
        </div>

        {/* AI Roast: mascot avatar + comic speech bubble */}
        <div className="flex items-start gap-4 mb-6 pl-2">
          <div className="w-14 h-14 shrink-0 rounded-full bg-[#170B0E] border-2 border-white flex justify-center items-center text-2xl mascot-bounce">
            🌶️
          </div>
          <div className="speech-bubble p-4 flex-1">
            <span className="block font-black text-xs uppercase tracking-wider mb-1 text-[#E0311B]">Bé Ớt Mỏ Hỗn:</span>
            <p className="text-sm leading-relaxed font-medium">"{result.roast}"</p>
          </div>
        </div>

        {/* Macros as pill badges */}
        <div className="flex justify-center gap-3 flex-wrap">
          {macros.map((m) => (
            <div key={m.label} className="bg-white/90 rounded-full px-4 py-2 flex items-center gap-2 shadow-md">
              <span>{m.icon}</span>
              <span className="font-black text-[#170B0E] text-sm">{m.value}g</span>
              <span className="text-[#170B0E]/60 text-xs font-semibold">{m.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 mt-auto">
        <button className="flex-1 flex justify-center items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white py-4 rounded-2xl text-md font-bold transition-colors">
          <Download size={20} /> Lưu
        </button>
        <button
          onClick={() => alert('Đã tạo layout Story đẹp mắt và sẵn sàng chia sẻ!')}
          className="flex-[2] flex justify-center items-center gap-2 chili-gradient text-white py-4 rounded-2xl text-md font-black shadow-[0_5px_25px_rgba(255,90,31,0.5)] hover:scale-[1.02] transition-transform"
        >
          <Share2 size={20} /> Khoe Story
        </button>
      </div>
    </div>
  );
}

