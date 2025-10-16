const mongoose = require("mongoose");
const Round = require("./round");
const Team = require("./team");

const quizSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    adminId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    rounds: [
      { type: mongoose.Schema.Types.ObjectId, ref: "Round", required: true },
    ],
    teams: [
      { type: mongoose.Schema.Types.ObjectId, ref: "Team", required: true },
    ],
    numTeams: { type: Number, default: 1 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Quiz", quizSchema);
