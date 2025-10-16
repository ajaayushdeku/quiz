const mongoose = require("mongoose");
const { Schema } = mongoose;

const questionSchema = new Schema(
  {
    text: { type: String, required: true },
    options: [{ type: String, required: true }],
    correctAnswer: { type: String, required: true },
    points: { type: Number, default: 0 },
    category: {
      type: String,
      enum: [
        "Physics",
        "Maths",
        "Chemistry",
        "Biology",
        "Zoology",
        "Botany",
        "Geography",
        "GK",
        "Science",
        "Culture",
        "General",
        "Estimation",
        "RapidFire",
        "Buzzer",
        "Subjective",
        "Art",
        "Astronomy",
      ],
      required: true,
    },
    round: {
      type: Schema.Types.ObjectId,
      ref: "Round",
      required: true,
    },
    media: {
      type: {
        type: String,
        enum: ["image", "video"], // only valid media types
      },
      url: { type: String },
      publicId: { type: String },
      resourceType: { type: String },
    },
    adminId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

// Pre-save hook to remove media if type or url is not provided
questionSchema.pre("save", function (next) {
  if (!this.media?.type || !this.media?.url) {
    this.media = undefined;
  }
  next();
});

module.exports = mongoose.model("Question", questionSchema);
