import React, { useState } from 'react';
import { X, Maximize } from 'lucide-react';

export default function CameraSnap({ onClose, onScanComplete }) {
  const [scanning, setScanning] = useState(false);

  const handleSnap = () => {
    setScanning(true);
    setTimeout(() => {
      onScanComplete({
        name: 'Bún Đậu Mắm Tôm',
        calories: 850,
        macros: { protein: 40, carbs: 90, fat: 35 },
        roast: "Trời đánh tránh bữa ăn, nhưng mỡ máu thì không tránh bạn đâu nha! Bớt chấm ngập mắm tôm lại! 🙄"
      });
    }, 3000); // 3 seconds scanning simulation
  };

  return (
    <div className="absolute inset-0 bg-black z-50 overflow-hidden">
      {/* Header */}
      <div className="absolute top-6 left-6 right-6 flex justify-between items-center z-50">
        <button onClick={onClose} className="p-2 bg-black/50 rounded-full backdrop-blur-md">
          <X size={24} className="text-white" />
        </button>
        <div className="bg-black/50 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#FF5A1F] animate-pulse"></span>
          <span className="text-[#FFB93C] font-bold text-sm tracking-widest">BÉ ỚT ĐANG NGẮM</span>
        </div>
      </div>

      {/* Camera Viewport (Simulated with image) */}
      <div className="w-full h-full relative">
        <img 
          src="https://images.unsplash.com/photo-1698246726880-bfd6c659e54f?q=80&w=600&auto=format&fit=crop" 
          alt="Bún Đậu" 
          className={`w-full h-full object-cover transition-opacity duration-1000 ${scanning ? 'opacity-60 scale-105' : 'opacity-100'}`}
        />
        
        {/* Viewfinder Target */}
        {!scanning && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-2 border-dashed border-white/40 rounded-3xl flex justify-center items-center">
            <Maximize size={48} className="text-white/40" />
            <p className="absolute -bottom-8 text-white/70 text-sm font-medium tracking-wide">Căn chỉnh món ăn vào khung</p>
          </div>
        )}

        {/* Scanning Animation */}
        {scanning && (
          <>
            <div className="absolute inset-x-0 h-1 bg-[#FF5A1F] shadow-[0_0_20px_5px_rgba(255,90,31,0.6)] animate-[scanLine_3s_ease-in-out_infinite] z-40" style={{ top: '10%' }} />

            {/* AI Bounding Boxes Simulation */}
            <div className="absolute top-[30%] left-[20%] w-24 h-24 border border-[#FF5A1F] bg-[#FF5A1F]/10 rounded-lg animate-pulse" />
            <div className="absolute top-[50%] right-[25%] w-20 h-20 border border-[#FF2E7E] bg-[#FF2E7E]/10 rounded-lg animate-pulse delay-75" />

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-50">
              <span className="text-4xl mascot-bounce mb-3">🌶️</span>
              <div className="text-[#FFB93C] text-xl font-bold drop-shadow-md tracking-wider">
                Bé Ớt đang soi món...
              </div>
              <p className="text-white/80 text-xs mt-2 text-center w-48">Nhận diện nguyên liệu Việt Nam...</p>
            </div>
          </>
        )}
      </div>

      {/* Snap Button */}
      <div className="absolute bottom-10 inset-x-0 flex justify-center z-50">
        <button 
          onClick={handleSnap}
          disabled={scanning}
          className={`w-20 h-20 rounded-full bg-transparent border-4 border-white flex justify-center items-center transition-all ${scanning ? 'cursor-default opacity-50' : 'cursor-pointer hover:scale-105'}`}
        >
          <div className={`w-14 h-14 rounded-full transition-all duration-300 ${scanning ? 'bg-white/50 scale-75' : 'bg-white'}`} />
        </button>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scanLine {
          0% { top: 15%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 85%; opacity: 0; }
        }
      `}} />
    </div>
  );
}

