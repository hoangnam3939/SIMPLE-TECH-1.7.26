import { useState } from 'react';
import Home from './components/Home';
import CameraSnap from './components/CameraSnap';
import ViralShare from './components/ViralShare';
import { Home as HomeIcon, User, Camera } from 'lucide-react';

function App() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [scanResult, setScanResult] = useState(null);

  const navigateTo = (screen) => setCurrentScreen(screen);

  return (
    <div className="relative min-h-screen max-w-md mx-auto bg-[#0A0A0A] text-white overflow-hidden shadow-2xl">
      {/* Screens */}
      {currentScreen === 'home' && <Home onSnapClick={() => navigateTo('camera')} />}
      {currentScreen === 'camera' && (
        <CameraSnap 
          onClose={() => navigateTo('home')} 
          onScanComplete={(result) => {
            setScanResult(result);
            navigateTo('viral');
          }} 
        />
      )}
      {currentScreen === 'viral' && (
        <ViralShare 
          result={scanResult} 
          onBack={() => navigateTo('home')} 
        />
      )}

      {/* Bottom Navigation */}
      {currentScreen === 'home' && (
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-[#0A0A0A]/90 backdrop-blur-lg border-t border-white/10 flex justify-around items-center px-5 z-10 pb-4">
          <div className="flex flex-col items-center text-[#FF5A1F] cursor-pointer">
            <HomeIcon size={24} />
            <span className="text-[10px] mt-1 font-medium">Home</span>
          </div>

          <div
            onClick={() => navigateTo('camera')}
            className="w-16 h-16 rounded-full bg-[#170B0E] border-2 border-[#FF5A1F] flex justify-center items-center -translate-y-6 cursor-pointer shadow-[0_0_20px_rgba(255,90,31,0.5)] hover:scale-105 transition-transform animate-pulse"
          >
            <div className="w-12 h-12 rounded-full chili-gradient flex justify-center items-center text-white">
               <Camera size={24} className="fill-current" />
            </div>
          </div>

          <div className="flex flex-col items-center text-gray-500 cursor-pointer hover:text-white transition-colors">
            <User size={24} />
            <span className="text-[10px] mt-1 font-medium">Hồ sơ</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

