import { useEffect, useState } from 'react';
import { Loader2, CheckCircle2, Heart, Unlock, ServerCrash, ArrowRight } from 'lucide-react';
import { NumBadge, SectionTag } from './ui.jsx';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';
// App thật nằm cùng domain với trang bán hàng (index.html), nên dùng đường dẫn tương đối.
const APP_URL = '/';
const REDIRECT_DELAY_SECONDS = 3;

// Cả 2 gói cùng giá 10.000đ, khác nhau ở mục đích — sửa lại nếu bạn muốn nội dung khác.
const PLANS = [
  {
    id: 'unlock',
    icon: <Unlock size={22} className="text-white" />,
    label: 'Mở Khoá CaloViva',
    desc: 'Dùng trọn đời, không quảng cáo',
    price: 10000,
  },
  {
    id: 'support',
    icon: <Heart size={22} className="text-white" />,
    label: 'Ủng Hộ Đội Ngũ',
    desc: 'Tiếp lửa cho Bé Ớt tiếp tục cà khịa 🌶️',
    price: 10000,
  },
];

const currency = (n) => new Intl.NumberFormat('vi-VN').format(n) + 'đ';

export default function PaymentSection() {
  const [selected, setSelected] = useState(null);
  const [order, setOrder] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | creating | waiting | paid | error
  const [errorMsg, setErrorMsg] = useState('');
  const [redirectIn, setRedirectIn] = useState(REDIRECT_DELAY_SECONDS);

  const selectPlan = async (plan) => {
    setSelected(plan);
    setOrder(null);
    setStatus('creating');
    setErrorMsg('');
    try {
      const res = await fetch(`${API_BASE}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId: plan.id, planLabel: plan.label, amount: plan.price }),
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setOrder(data);
      setStatus('waiting');
    } catch {
      setStatus('error');
      setErrorMsg('Không kết nối được máy chủ thanh toán. Kiểm tra lại server backend (server/index.js) đã chạy chưa.');
    }
  };

  useEffect(() => {
    selectPlan(PLANS[0]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (status !== 'waiting' || !order?.code) return;
    const interval = setInterval(async () => {
      try {
        const res = await fetch(`${API_BASE}/api/orders/${order.code}`);
        const data = await res.json();
        if (data.status === 'paid') {
          setStatus('paid');
          clearInterval(interval);
        }
      } catch {
        /* mất mạng tạm thời khi poll — thử lại ở lần tiếp theo */
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [status, order]);

  const appUrlWithCode = order ? `${APP_URL}?code=${order.code}` : APP_URL;

  useEffect(() => {
    if (status !== 'paid') return;
    if (redirectIn <= 0) {
      window.location.href = appUrlWithCode;
      return;
    }
    const timeout = setTimeout(() => setRedirectIn((s) => s - 1), 1000);
    return () => clearTimeout(timeout);
  }, [status, redirectIn, appUrlWithCode]);

  return (
    <section id="thanh-toan" className="max-w-4xl mx-auto px-6 py-14">
      <div className="flex items-start gap-5 mb-10">
        <NumBadge n="07" />
        <div>
          <SectionTag>Thanh toán ngay</SectionTag>
          <h2 className="text-2xl md:text-3xl font-black mt-1">Chỉ 10.000đ — quét QR bên dưới là xong</h2>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5 mb-8">
        {PLANS.map((plan) => (
          <button
            key={plan.id}
            onClick={() => selectPlan(plan)}
            className={`glass-panel p-6 text-left transition-all ${
              selected?.id === plan.id ? 'border-2 border-[#FF5A1F] shadow-[0_0_25px_rgba(255,90,31,0.25)]' : 'border-2 border-transparent hover:border-white/20'
            }`}
          >
            <div className="w-11 h-11 rounded-full chili-gradient flex items-center justify-center mb-4">
              {plan.icon}
            </div>
            <h3 className="font-bold text-lg mb-1">{plan.label}</h3>
            <p className="text-gray-400 text-sm mb-4">{plan.desc}</p>
            <p className="text-3xl font-black text-gradient">{currency(plan.price)}</p>
          </button>
        ))}
      </div>

      {status !== 'idle' && (
        <div className="glass-panel p-8 flex flex-col items-center text-center">
          {status === 'creating' && (
            <>
              <Loader2 size={32} className="animate-spin text-[#FF5A1F] mb-3" />
              <p className="font-bold">Đang tạo mã QR cho gói "{selected?.label}"...</p>
            </>
          )}

          {status === 'waiting' && order && (
            <>
              <div className="bg-white p-4 rounded-2xl mb-4">
                <img src={order.qrUrl} alt={`QR thanh toán ${currency(order.amount)}`} className="w-56 h-56 object-contain" />
              </div>
              <p className="font-black text-xl mb-1">{currency(order.amount)}</p>
              <p className="text-gray-400 text-sm mb-4">Nội dung chuyển khoản: <span className="font-mono text-[#FFB93C]">{order.code}</span></p>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Loader2 size={16} className="animate-spin" />
                Đang chờ thanh toán, tự động xác nhận trong vài giây sau khi chuyển khoản...
              </div>
            </>
          )}

          {status === 'paid' && (
            <>
              <CheckCircle2 size={40} className="text-[#FFB93C] mb-3" />
              <p className="font-black text-xl mb-1">Thanh toán thành công!</p>
              <p className="text-gray-400 text-sm mb-5">Cảm ơn bạn đã đồng hành cùng CaloViva 🌶️ — đang mở khoá quyền dùng app...</p>
              <a
                href={appUrlWithCode}
                className="chili-gradient px-8 py-4 rounded-2xl font-black flex items-center gap-2 shadow-[0_8px_25px_rgba(255,90,31,0.4)] hover:scale-105 transition-transform"
              >
                Vào dùng CaloViva ngay <ArrowRight size={20} />
              </a>
              <p className="text-gray-500 text-xs mt-4">Tự động chuyển sau {redirectIn}s...</p>
            </>
          )}

          {status === 'error' && (
            <>
              <ServerCrash size={32} className="text-red-400 mb-3" />
              <p className="font-bold mb-1">Chưa tạo được đơn hàng</p>
              <p className="text-gray-400 text-sm max-w-sm">{errorMsg}</p>
            </>
          )}
        </div>
      )}
    </section>
  );
}
