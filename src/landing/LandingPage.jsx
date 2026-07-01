import { useState } from 'react';
import {
  Flame, Camera, Share2, Sparkles, Star, MessageSquare,
  Gift, Send, CheckCircle2, Download, Lock, Zap,
} from 'lucide-react';
import { NumBadge, SectionTag } from './ui.jsx';
import PaymentSection from './PaymentSection.jsx';

const features = [
  {
    n: '02',
    icon: <Camera size={26} className="text-white" />,
    title: 'Chụp là ra — hiểu cả đồ ăn Việt',
    desc: 'Không cần gõ, không cần tìm database. Chĩa camera vào Bún Đậu, Phở, Bánh Mì… AI nhận diện và tính Kcal + macro trong 3 giây.',
  },
  {
    n: '03',
    icon: <span className="text-2xl">🌶️</span>,
    title: 'AI "Mỏ Hỗn" — cà khịa để bạn giảm cân thật',
    desc: 'Không phải app đếm calo vô tri. Bé Ớt sẽ chửi yêu bạn mỗi khi ăn hơi quá tay — hài hước, mặn mà, nhớ đời.',
  },
  {
    n: '04',
    icon: <Share2 size={24} className="text-white" />,
    title: 'Khoe Story — viral trong 1 chạm',
    desc: 'Kết quả tự động dựng thành card đẹp như sticker, sẵn sàng đăng Story/TikTok. Không cần chỉnh sửa gì thêm.',
  },
];

const testimonials = [
  { name: 'Minh Anh', handle: '@minhanhh.foodie', quote: 'Bị AI chửi vì ăn trà sữa full topping mà cười xỉu, share liền lên story 😂', stars: 5 },
  { name: 'Quốc Bảo', handle: '@baoquocc', quote: 'Cuối cùng cũng có app nhận ra Bún Đậu Mắm Tôm chứ không tính nhầm ra Pizza.', stars: 5 },
  { name: 'Thuỳ Linh', handle: '@linhlinh.diary', quote: 'Câu roast mặn tới mức mình bớt gọi trà sữa thật, hiệu quả bất ngờ.', stars: 5 },
];

export default function LandingPage() {
  const [form, setForm] = useState({ name: '', type: 'Ý kiến', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.message.trim()) return;
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-[#170B0E] text-white overflow-x-hidden">
      {/* Sticky nav */}
      <nav className="sticky top-0 z-50 bg-[#170B0E]/80 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-5xl mx-auto px-6 py-3 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-xl">🌶️</span>
            <span className="font-black tracking-wide">CaloViva AI</span>
          </div>
          <a href="#feedback" className="chili-gradient px-5 py-2 rounded-full text-sm font-bold shadow-[0_4px_15px_rgba(255,90,31,0.4)] hover:scale-105 transition-transform">
            Tải Ngay
          </a>
        </div>
      </nav>

      {/* Hero */}
      <header className="max-w-5xl mx-auto px-6 pt-16 pb-20 text-center relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-72 chili-gradient blur-[100px] opacity-30 -z-10" />
        <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-6">
          <Zap size={14} className="text-[#FFB93C]" />
          <span className="text-xs font-bold text-gray-300">Đang viral trên TikTok Việt Nam</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-tight mb-5">
          Chụp 1 phát ra Kcal —<br /> bị AI <span className="text-gradient">Mỏ Hỗn</span> cà khịa 🌶️
        </h1>
        <p className="text-gray-300 text-lg max-w-xl mx-auto mb-8">
          App đếm calo đầu tiên hiểu đồ ăn Việt & có cá tính riêng. Không nhàm chán, không nói lý thuyết — chỉ có sự thật (mặn).
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="#feedback" className="chili-gradient px-8 py-4 rounded-2xl font-black text-lg shadow-[0_10px_30px_rgba(255,90,31,0.45)] hover:scale-105 transition-transform flex items-center gap-2">
            <Download size={20} /> Tải CaloViva — Miễn phí
          </a>
          <div className="flex items-center gap-1 text-sm text-gray-400">
            <div className="flex text-[#FFB93C]">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <span>4.9/5 · 12,000+ đánh giá</span>
          </div>
        </div>
      </header>

      {/* 01 — Problem */}
      <section className="max-w-4xl mx-auto px-6 py-14">
        <div className="flex items-start gap-5">
          <NumBadge n="01" />
          <div>
            <SectionTag>Vấn đề</SectionTag>
            <h2 className="text-2xl md:text-3xl font-black mt-1 mb-3">Đếm calo mãi mà chả app nào hiểu Bún Đậu Mắm Tôm</h2>
            <p className="text-gray-400 leading-relaxed">
              Các app đếm calo phổ biến chỉ quen với salad và ức gà — chấm mắm tôm vào là loạn số liệu. Chưa kể giao diện khô khan,
              dùng vài ngày là bỏ vì chẳng ai "nhắc nhở" mình theo cách khiến mình muốn nghe.
            </p>
          </div>
        </div>
      </section>

      {/* 02-04 — Features */}
      <section className="max-w-4xl mx-auto px-6 py-6 space-y-10">
        {features.map((f) => (
          <div key={f.n} className="flex items-start gap-5">
            <NumBadge n={f.n} />
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">{f.icon}</div>
                <h3 className="text-xl font-bold">{f.title}</h3>
              </div>
              <p className="text-gray-400 leading-relaxed">{f.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* 05 — Live demo */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="flex items-start gap-5 mb-10">
          <NumBadge n="05" />
          <div>
            <SectionTag>Trải nghiệm thật</SectionTag>
            <h2 className="text-2xl md:text-3xl font-black mt-1">Không phải ảnh chụp màn hình — đây là app thật</h2>
          </div>
        </div>
        <div className="flex justify-center">
          <div className="w-[300px] h-[620px] bg-black rounded-[2.5rem] border-[6px] border-[#2A1200] shadow-[0_30px_60px_rgba(0,0,0,0.5)] overflow-hidden relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-5 bg-[#2A1200] rounded-b-2xl z-10" />
            <iframe src="/index.html" title="CaloViva AI — Demo trực tiếp" className="w-full h-full border-0" />
          </div>
        </div>
        <p className="text-center text-gray-500 text-sm mt-4">👆 Bấm nút camera xanh cam để thử tính năng quét món ăn ngay tại đây</p>
      </section>

      {/* 06 — Social proof */}
      <section className="max-w-5xl mx-auto px-6 py-14">
        <div className="flex items-start gap-5 mb-10">
          <NumBadge n="06" />
          <div>
            <SectionTag>Cộng đồng nói gì</SectionTag>
            <h2 className="text-2xl md:text-3xl font-black mt-1">Bị chửi mà vẫn thích, đó là CaloViva</h2>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div key={t.handle} className="glass-panel p-5">
              <div className="flex text-[#FFB93C] mb-3">
                {[...Array(t.stars)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <p className="text-gray-200 text-sm leading-relaxed mb-4">"{t.quote}"</p>
              <div className="text-sm">
                <span className="font-bold">{t.name}</span>
                <span className="text-gray-500"> · {t.handle}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 07 — Thanh toán */}
      <PaymentSection />

      {/* 08 — Quà tặng (pending) */}
      <section className="max-w-4xl mx-auto px-6 py-14">
        <div className="flex items-start gap-5 mb-8">
          <NumBadge n="08" />
          <div>
            <SectionTag>Ưu đãi ra mắt</SectionTag>
            <h2 className="text-2xl md:text-3xl font-black mt-1">Quà tặng dành cho người tải sớm</h2>
          </div>
        </div>
        {/* Nội dung quà tặng: chờ cung cấp — đang để dạng "sắp bật mí" */}
        <div className="relative glass-panel p-10 text-center overflow-hidden">
          <div className="absolute inset-0 backdrop-blur-md bg-black/30 flex flex-col items-center justify-center gap-3 z-10">
            <div className="w-14 h-14 rounded-full chili-gradient flex items-center justify-center">
              <Lock size={24} className="text-white" />
            </div>
            <p className="font-black text-lg">🎁 Sắp bật mí...</p>
            <p className="text-gray-400 text-sm max-w-sm">Phần quà đặc biệt cho người tải sớm đang được chuẩn bị. Theo dõi để không bỏ lỡ!</p>
          </div>
          <div className="opacity-40 blur-sm select-none pointer-events-none">
            <Gift size={64} className="mx-auto mb-4 text-[#FFB93C]" />
            <p className="font-bold text-xl">Ưu đãi độc quyền</p>
            <p className="text-gray-400">Chi tiết đang cập nhật</p>
          </div>
        </div>
      </section>

      {/* 09 — Feedback */}
      <section id="feedback" className="max-w-2xl mx-auto px-6 py-16">
        <div className="flex items-start gap-5 mb-8">
          <NumBadge n="09" />
          <div>
            <SectionTag>Góp ý cho tụi mình</SectionTag>
            <h2 className="text-2xl md:text-3xl font-black mt-1">Bạn nghĩ gì về CaloViva?</h2>
          </div>
        </div>

        {sent ? (
          <div className="glass-panel p-8 text-center">
            <CheckCircle2 size={40} className="mx-auto text-[#FFB93C] mb-3" />
            <p className="font-bold text-lg mb-1">Cảm ơn bạn đã góp ý!</p>
            <p className="text-gray-400 text-sm">Đội ngũ CaloViva sẽ đọc từng dòng bạn gửi.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="glass-panel p-6 space-y-4">
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5 block">Tên của bạn</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Bạn tên gì?"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#FF5A1F] transition-colors placeholder:text-gray-600"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5 block">Loại góp ý</label>
              <div className="flex gap-2">
                {['Ý kiến', 'Đề xuất tính năng'].map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setForm({ ...form, type: t })}
                    className={`px-4 py-2 rounded-xl text-sm font-bold border transition-colors ${
                      form.type === t
                        ? 'chili-gradient border-transparent text-white'
                        : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5 block">Nội dung</label>
              <textarea
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Bạn thích gì, ghét gì, hoặc muốn CaloViva làm thêm tính năng nào?"
                rows={4}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#FF5A1F] transition-colors placeholder:text-gray-600 resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full chili-gradient py-4 rounded-xl font-black flex items-center justify-center gap-2 shadow-[0_8px_25px_rgba(255,90,31,0.4)] hover:scale-[1.02] transition-transform"
            >
              <Send size={18} /> Gửi góp ý
            </button>
          </form>
        )}
      </section>

      {/* Final CTA */}
      <footer className="max-w-4xl mx-auto px-6 py-16 text-center border-t border-white/10">
        <Sparkles size={28} className="mx-auto text-[#FFB93C] mb-4" />
        <h2 className="text-3xl md:text-4xl font-black mb-4">Sẵn sàng bị Bé Ớt cà khịa chưa?</h2>
        <a href="#feedback" className="inline-flex items-center gap-2 chili-gradient px-8 py-4 rounded-2xl font-black text-lg shadow-[0_10px_30px_rgba(255,90,31,0.45)] hover:scale-105 transition-transform">
          <Flame size={20} /> Tải CaloViva AI Ngay
        </a>
        <p className="text-gray-600 text-xs mt-10">© 2026 CaloViva AI. Made with 🌶️ tại Việt Nam.</p>
      </footer>
    </div>
  );
}
