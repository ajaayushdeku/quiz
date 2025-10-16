// seedQuiz.js
const mongoose = require("mongoose");
const Quiz = require("./src/models/quiz"); // adjust path if needed
const Round = require("./src/models/round");
const Team = require("./src/models/team");
const connectDB = require("./src/config/db"); // your DB connection file

const seedQuizzes = async () => {
  await connectDB();

  try {
    // Fetch existing rounds and teams
    const rounds = await Round.find();
    const teams = await Team.find();

    if (!rounds.length || !teams.length) {
      console.log("⚠️ No rounds or teams found. Seed them first.");
      return process.exit(1);
    }

    // Example adminId (can be from any existing team/admin)
    const adminId = teams[0].adminId;

    const quizzes = [
      {
        name: "General Knowledge Quiz",
        adminId,
        rounds: rounds.slice(0, 3).map((r) => r._id), // first 3 rounds
        teams: teams.slice(0, 4).map((t) => t._id), // first 4 teams
        numTeams: 4,
      },
      {
        name: "Science Quiz",
        adminId,
        rounds: rounds.slice(1, 4).map((r) => r._id), // next 3 rounds
        teams: teams.slice(0, 3).map((t) => t._id),
        numTeams: 3,
      },
    ];

    await Quiz.insertMany(quizzes);
    console.log("✅ Quizzes seeded successfully!");
    process.exit();
  } catch (err) {
    console.error("❌ Error inserting quizzes:", err);
    process.exit(1);
  }
};

seedQuizzes();
