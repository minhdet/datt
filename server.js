const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Phục vụ các file tĩnh từ thư mục "public"
app.use(express.static(path.join(__dirname, "public")));

let accounts = [
  { id: 1, name: "Netflix Premium 1 Tháng", price: 65000, icon: "🎬" },
  { id: 2, name: "Spotify Premium 1 Tháng", price: 29000, icon: "🎵" },
  { id: 3, name: "YouTube Premium 1 Tháng", price: 35000, icon: "▶️" },
  { id: 4, name: "Canva Pro Vĩnh Viễn", price: 150000, icon: "🎨" },
];

// Routes giao diện
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/admin", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "admin.html"));
});

// --- API ---
app.get("/api/accounts", (req, res) => {
  res.json(accounts);
});

app.post("/api/checkout", (req, res) => {
  const { accountId } = req.body;
  const account = accounts.find((a) => a.id === accountId);
  if (!account) return res.status(404).json({ error: "Không tìm thấy" });

  const description = `DH${Math.floor(1000 + Math.random() * 9000)}`;
  const vietqrUrl = `https://img.vietqr.io/image/Sacombank-070133889130-compact.png?amount=${account.price}&addInfo=${encodeURIComponent(description)}&accountName=TRAN%20MINH%20DAT`;

  res.json({ vietqrUrl, account, description, expiresIn: 600 });
});

app.post("/api/accounts", (req, res) => {
  const newAcc = { id: Date.now(), ...req.body, price: Number(req.body.price) };
  accounts.push(newAcc);
  res.json(newAcc);
});

app.delete("/api/accounts/:id", (req, res) => {
  const id = parseInt(req.params.id);
  accounts = accounts.filter((a) => a.id !== id);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

module.exports = app;
