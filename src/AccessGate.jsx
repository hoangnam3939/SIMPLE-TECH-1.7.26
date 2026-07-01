import { useEffect, useState } from 'react';
import { Loader2, Lock } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';
const STORAGE_KEY = 'caloviva_unlocked';

export default function AccessGate({ children }) {
  const [state, setState] = useState('checking'); // checking | unlocked | locked

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY) === 'true') {
      setState('unlocked');
      return;
    }

    const code = new URLSearchParams(window.location.search).get('code');
    if (!code) {
      setState('locked');
      return;
    }

    fetch(`${API_BASE}/api/orders/${code}`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (data.status === 'paid') {
          localStorage.setItem(STORAGE_KEY, 'true');
          setState('unlocked');
        } else {
          setState('locked');
        }
      })
      .catch(() => setState('locked'));
  }, []);

  if (state === 'checking') {
    return (
      <div className="relative min-h-screen max-w-md mx-auto bg-[#170B0E] text-white flex flex-col items-center justify-center gap-3">
        <Loader2 size={32} className="animate-spin text-[#FF5A1F]" />
        <p className="text-gray-400 text-sm">Đang kiểm tra quyền truy cập...</p>
      </div>
    );
  }

  if (state === 'locked') {
    return (
      <div className="relative min-h-screen max-w-md mx-auto bg-[#170B0E] text-white flex flex-col items-center justify-center gap-4 p-8 text-center">
        <div className="w-16 h-16 rounded-full chili-gradient flex items-center justify-center">
          <Lock size={28} className="text-white" />
        </div>
        <h1 className="text-2xl font-black">Bạn chưa mở khoá CaloViva</h1>
        <p className="text-gray-400 text-sm">Chỉ 10.000đ để dùng trọn đời — quét QR thanh toán để nhận quyền dùng ngay.</p>
        <a
          href="/landing.html#thanh-toan"
          className="chili-gradient px-8 py-4 rounded-2xl font-black shadow-[0_8px_25px_rgba(255,90,31,0.4)] hover:scale-105 transition-transform"
        >
          Mua ngay 10.000đ
        </a>
      </div>
    );
  }

  return children;
}
