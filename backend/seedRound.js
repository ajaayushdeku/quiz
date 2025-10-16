const mongoose = require("mongoose");
const Round = require("./src/models/round"); // adjust path if needed
const connectDB = require("./src/config/db");

const seedRound = async () => {
  await connectDB();

  // Example adminId (replace with a real ObjectId from your users collection)
  const adminId = new mongoose.Types.ObjectId();

  const rounds = [
    {
      name: "General",
      category: "general round",
      timeLimitType: "perRound",
      timeLimitValue: 120, // seconds
      rules: { enablePass: true, enableNegative: false },
      adminId,
      questions: [],
    },
    {
      name: "Subjective",
      category: "subject round",
      timeLimitType: "perQuestion",
      timeLimitValue: 60,
      rules: { enablePass: false, enableNegative: false },
      adminId,
      questions: [],
    },
    {
      name: "Estimation",
      category: "estimation round",
      timeLimitType: "perRound",
      timeLimitValue: 90,
      rules: { enablePass: true, enableNegative: false },
      adminId,
      questions: [],
    },
    {
      name: "RapidFire",
      category: "rapid fire round",
      timeLimitType: "perQuestion",
      timeLimitValue: 30,
      rules: { enablePass: false, enableNegative: false },
      adminId,
      questions: [],
    },
    {
      name: "Buzzer",
      category: "buzzer round",
      timeLimitType: "perQuestion",
      timeLimitValue: 20,
      rules: { enablePass: false, enableNegative: true },
      adminId,
      questions: [],
    },
  ];

  try {
    await Round.insertMany(rounds);
    console.log("✅ Rounds inserted successfully!");
    process.exit();
  } catch (err) {
    console.error("❌ Error inserting rounds:", err);
    process.exit(1);
  }
};

seedRound();
