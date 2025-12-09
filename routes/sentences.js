const express = require('express');
const router = express.Router();
const Sentence = require('../models/Sentence');

// إضافة جملة جديدة
router.post('/add', async (req, res) => {
  const { hassani, arabic, addedBy } = req.body;

  if (!hassani || !arabic || !addedBy) {
    return res.status(400).json({ message: "الرجاء إدخال كل الحقول" });
  }

  try {
    const sentence = new Sentence({ hassani, arabic, addedBy });
    await sentence.save();
    res.json({ message: "تمت إضافة الجملة", sentence });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "حدث خطأ في السيرفر" });
  }
});

// جلب جميع الجمل
router.get('/all', async (req, res) => {
  try {
    const sentences = await Sentence.find().sort({ createdAt: -1 });
    res.json(sentences);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "حدث خطأ في السيرفر" });
  }
});

// تعديل جملة
router.put('/edit/:id', async (req, res) => {
  const { id } = req.params;
  const { hassani, arabic } = req.body;

  try {
    const sentence = await Sentence.findByIdAndUpdate(
      id,
      { hassani, arabic },
      { new: true }
    );

    if (!sentence) return res.status(404).json({ message: "الجملة غير موجودة" });
    res.json({ message: "تم تعديل الجملة", sentence });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "حدث خطأ في السيرفر" });
  }
});

// حذف جملة
router.delete('/delete/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const sentence = await Sentence.findByIdAndDelete(id);
    if (!sentence) return res.status(404).json({ message: "الجملة غير موجودة" });
    res.json({ message: "تم حذف الجملة" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "حدث خطأ في السيرفر" });
  }
});

// إحصائيات عدد الجمل لكل عضو
router.get('/stats', async (req, res) => {
  try {
    const stats = await Sentence.aggregate([
      {
        $group: {
          _id: "$addedBy",
          count: { $sum: 1 }
        }
      }
    ]);

    const total = await Sentence.countDocuments();
    res.json({ total, stats });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "حدث خطأ في السيرفر" });
  }
});

// التحقق من وجود جملة مسبقة
router.post('/check', async (req, res) => {
  const { hassani, arabic } = req.body;

  try {
    const existing = await Sentence.find({
      $or: [
        { hassani: hassani },
        { arabic: arabic }
      ]
    });

    if (existing.length > 0) {
      // إرجاع نتائج التطابق
      return res.json({ exists: true, sentences: existing });
    } else {
      return res.json({ exists: false });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "حدث خطأ في السيرفر" });
  }
});

module.exports = router;