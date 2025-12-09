const mongoose = require("mongoose");
const Sentence = require("./models/Sentence");
require("dotenv").config();

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("✅ Connected to MongoDB Atlas");

    const newSentence = new Sentence({
      hassaniya: "اختبار Atlas",
      arabic: "Atlas Test"
    });

    await newSentence.save();
    console.log("✅ Sentence saved!");
    mongoose.disconnect();
  })
  .catch((err) => console.error("❌ Error:", err));