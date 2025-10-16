const mongoose = require("mongoose");
const Team = require("./src/models/team"); // adjust path if needed
const connectDB = require("./src/config/db");

const seedTeam = async () => {
  await connectDB();

  // Example adminId (replace with a real admin ObjectId from your users collection)
  const adminId = new mongoose.Types.ObjectId();

  const teams = [
    { name: "Alpha", points: 0, adminId },
    { name: "Bravo", points: 0, adminId },
    { name: "Charlie", points: 0, adminId },
    { name: "Delta", points: 0, adminId },
    { name: "Echo", points: 0, adminId },
    { name: "Foxtrot", points: 0, adminId },
  ];

  try {
    await Team.insertMany(teams);
    console.log("✅ Teams inserted successfully!");
    process.exit();
  } catch (err) {
    console.error("❌ Error inserting teams:", err);
    process.exit(1);
  }
};

seedTeam();
