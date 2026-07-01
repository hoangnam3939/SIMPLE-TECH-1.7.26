import { useEffect, useState } from 'react';
import { Loader2, Lock, ServerCrash } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';
const STORAGE_KEY = 'caloviva_unlocked';
const currency = (n) => new Intl.NumberFormat('vi-VN').format(n) + 'đ';

export default function AccessGate({ children }) {
  const [state, setState] = useState('checking'); // checking | locked | buying | waiting | unlocked
  const [order, setOrder] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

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

  const buyNow = async () => {
    setState('buying');
    setErrorMsg('');
    try {
      const res = await fetch(`${API_BASE}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId: 'unlock', planLabel: 'Mở Khoá CaloViva', amount: 10000 }),
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setOrder(data);
      setState('waiting');
    } catch {
      setErrorMsg('Không kết nối được máy chủ thanh toán. Thử lại sau ít phút.');
      setState('locked');
    }
  };

  useEffect(() => {
    if (state !== 'waiting' || !order?.code) return;
    const interval = setInterval(async () => {
      try {
        const res = await fetch(`${API_BASE}/api/orders/${order.code}`);
        const data = await res.json();
        if (data.status === 'paid') {
          localStorage.setItem(STORAGE_KEY, 'true');
          setState('unlocked');
          clearInterval(interval);
        }
      } catch {
        /* mất mạng tạm thời khi poll — thử lại ở lần tiếp theo */
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [state, order]);

  if (state === 'checking' || state === 'buying') {
    return (
      <div className="relative min-h-screen max-w-md mx-auto bg-[#170B0E] text-white flex flex-col items-center justify-center gap-3">
        <Loader2 size={32} className="animate-spin text-[#FF5A1F]" />
        <p className="text-gray-400 text-sm">
          {state === 'buying' ? 'Đang tạo mã QR...' : 'Đang kiểm tra quyền truy cập...'}
        </p>
      </div>
    );
  }

  if (state === 'waiting' && order) {
    return (
      <div className="relative min-h-screen max-w-md mx-auto bg-[#170B0E] text-white flex flex-col items-center justify-center gap-3 p-8 text-center">
        <div className="bg-white p-4 rounded-2xl mb-2">
          <img src={order.qrUrl} alt={`QR thanh toán ${currency(order.amount)}`} className="w-56 h-56 object-contain" />
        </div>
        <p className="font-black text-xl">{currency(order.amount)}</p>
        <p className="text-gray-400 text-sm">Nội dung chuyển khoản: <span className="font-mono text-[#FFB93C]">{order.code}</span></p>
        <div className="flex items-center gap-2 text-sm text-gray-400 mt-2">
          <Loader2 size={16} className="animate-spin" />
          Đang chờ thanh toán, tự động mở khoá ngay sau khi chuyển khoản...
        </div>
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
        {errorMsg && (
          <p className="text-red-400 text-xs flex items-center gap-1"><ServerCrash size={14} /> {errorMsg}</p>
        )}
        <button
          onClick={buyNow}
          className="chili-gradient px-8 py-4 rounded-2xl font-black shadow-[0_8px_25px_rgba(255,90,31,0.4)] hover:scale-105 transition-transform"
        >
          Mua ngay 10.000đ
        </button>
      </div>
    );
  }

  return children;
}
