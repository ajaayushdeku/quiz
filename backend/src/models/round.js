const mongoose = require("mongoose");
const { Schema } = mongoose;

const RoundSchema = new Schema(
  {
    name: { type: String, required: true },
    category: {
      type: String,
      enum: [
        "general round",
        "subject round",
        "estimation round",
        "rapid fire round",
        "buzzer round",
      ],
      required: true,
    },
    timeLimitType: {
      type: String,
      enum: ["perRound", "perQuestion"],
      required: true,
    },
    timeLimitValue: { type: Number, required: true },
    rules: {
      enablePass: { type: Boolean, default: false },
      enableNegative: { type: Boolean, default: false },
    },
    quizId: { type: Schema.Types.ObjectId, ref: "Quiz" },
    questions: [{ type: Schema.Types.ObjectId, ref: "Question", default: [] }],
    adminId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Round", RoundSchema);
