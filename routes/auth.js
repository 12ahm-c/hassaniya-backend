const express = require('express');
const router = express.Router();
const User = require('../models/User');

// تسجيل الدخول
router.post('/login', async (req, res) => {
  const { email, code } = req.body;

  if (!email || !code) {
    return res.status(400).json({ message: "الرجاء إدخال الإيميل والكود" });
  }

  try {
    // البحث في MongoDB بشكل case-insensitive للإيميل
    const user = await User.findOne({
      email: new RegExp(`^${email.trim()}$`, 'i'),
      code: code.trim() // إذا تريد case-insensitive للكود ضع 'i' هنا أيضًا
    });

    if (!user) return res.status(401).json({ message: "الإيميل أو الكود خاطئ" });

    res.json({
      message: "تم تسجيل الدخول",
      user: { name: user.name, email: user.email }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "حدث خطأ في السيرفر" });
  }
});

module.exports = router;