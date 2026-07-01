import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import crypto from 'crypto';

const {
  PORT = 4000,
  FRONTEND_ORIGIN = 'http://localhost:5173',
  SEPAY_WEBHOOK_TOKEN,
  BANK_CODE,
  BANK_ACCOUNT_NUMBER,
  BANK_ACCOUNT_HOLDER,
} = process.env;

// Cho phép nhiều origin (dev + domain thật), cách nhau bằng dấu phẩy trong .env
const allowedOrigins = FRONTEND_ORIGIN.split(',').map((o) => o.trim());

const app = express();
app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

// In-memory order store. Đủ cho demo/prototype; thay bằng DB thật khi lên production.
const orders = new Map();

function makeOrderCode() {
  return `CV${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
}

app.get('/health', (_req, res) => res.json({ ok: true }));

app.post('/api/orders', (req, res) => {
  const { planId, planLabel, amount } = req.body || {};
  if (!planId || !amount) {
    return res.status(400).json({ error: 'Thiếu planId hoặc amount' });
  }
  if (!BANK_ACCOUNT_NUMBER || !BANK_CODE) {
    return res.status(500).json({ error: 'Server chưa cấu hình tài khoản ngân hàng (xem server/.env)' });
  }

  const code = makeOrderCode();
  const order = {
    code,
    planId,
    planLabel,
    amount: Number(amount),
    status: 'pending',
    createdAt: Date.now(),
  };
  orders.set(code, order);

  const qrUrl = `https://qr.sepay.vn/img?${new URLSearchParams({
    acc: BANK_ACCOUNT_NUMBER,
    bank: BANK_CODE,
    amount: String(order.amount),
    des: code,
    template: 'compact',
    holder: BANK_ACCOUNT_HOLDER || '',
  })}`;

  res.json({ code, amount: order.amount, qrUrl });
});

app.get('/api/orders/:code', (req, res) => {
  const order = orders.get(req.params.code);
  if (!order) return res.status(404).json({ error: 'Không tìm thấy đơn hàng' });
  res.json({ code: order.code, status: order.status, amount: order.amount });
});

// SePay gọi endpoint này khi có biến động số dư trong tài khoản ngân hàng liên kết.
app.post('/api/sepay-webhook', (req, res) => {
  const authHeader = req.headers.authorization || '';
  const expected = `Apikey ${SEPAY_WEBHOOK_TOKEN}`;
  if (!SEPAY_WEBHOOK_TOKEN || authHeader !== expected) {
    return res.status(401).json({ success: false, error: 'Sai hoặc thiếu SEPAY_WEBHOOK_TOKEN' });
  }

  const { content = '', transferAmount = 0, transferType } = req.body || {};

  if (transferType === 'in') {
    const matched = [...orders.values()].find(
      (o) => o.status === 'pending' && content.toUpperCase().includes(o.code)
    );
    if (matched && transferAmount >= matched.amount) {
      matched.status = 'paid';
      matched.paidAt = Date.now();
    }
  }

  // Luôn trả success:true trong 30s để SePay không retry, kể cả khi không khớp đơn nào.
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`CaloViva payment server đang chạy tại http://localhost:${PORT}`);
});
