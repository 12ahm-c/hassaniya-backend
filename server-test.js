const express = require('express');
const app = express();

app.use(express.json());

app.post('/api/auth/login', (req, res) => {
  const { email, code } = req.body;

  if (email === 'test@test.com' && code === '1234') {
    return res.json({
      message: "تم تسجيل الدخول",
      user: { name: "Test", email }
    });
  }

  res.status(401).json({ message: "الإيميل أو الكود خاطئ" });
});

app.listen(5000, () => {
  console.log("✅ Test server running on port 5000");
});