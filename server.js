const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ربط auth.js مباشرة
app.use('/api/auth', require('./routes/auth'));
// بعد app.use(express.json());
app.use('/api/sentences', require('./routes/sentences'));
// اختبار بسيط
app.get('/test', (req, res) => res.json({ ok: true }));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch(err => console.error(err));

app.listen(5000, () => console.log("Server running on port 5000"));