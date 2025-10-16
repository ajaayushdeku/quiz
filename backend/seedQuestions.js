const mongoose = require("mongoose");
const Question = require("./src/models/question"); // adjust path if needed
const Round = require("./src/models/round"); // we need this to get ObjectIds
const connectDB = require("./src/config/db"); // your DB connection file

const seedQuestions = async () => {
  await connectDB();

  try {
    // Fetch rounds to use their ObjectIds
    const rounds = await Round.find();
    if (rounds.length === 0) {
      console.log("⚠️ No rounds found. Please seed rounds first.");
      return process.exit(1);
    }

    // Example adminId (replace with a real admin ObjectId from your users collection)
    const adminId = new mongoose.Types.ObjectId();

    const questions = [
      // General Round
      {
        text: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        correctAnswer: "Mars",
        points: 10,
        round: rounds.find((r) => r.name === "General")._id,
        category: "GK",
        media: {
          type: "image",
          url: "https://dummyimage.com/600x400/ff0000/fff&text=Mars",
        },
        adminId,
      },
      {
        text: "What is the value of 7 × 8?",
        options: ["54", "56", "48", "64"],
        correctAnswer: "56",
        points: 10,
        round: rounds.find((r) => r.name === "General")._id,
        category: "Maths",
        adminId,
      },
      {
        text: "Who painted the Mona Lisa?",
        options: [
          "Vincent Van Gogh",
          "Leonardo da Vinci",
          "Pablo Picasso",
          "Michelangelo",
        ],
        correctAnswer: "Leonardo da Vinci",
        points: 10,
        round: rounds.find((r) => r.name === "General")._id,
        category: "Art",
        media: {
          type: "image",
          url: "https://dummyimage.com/600x400/0f0/000&text=Mona+Lisa",
        },
        adminId,
      },

      // Subjective Round
      {
        text: "What is the SI unit of force?",
        options: ["Joule", "Watt", "Newton", "Pascal"],
        correctAnswer: "Newton",
        points: 10,
        round: rounds.find((r) => r.name === "Subjective")._id,
        category: "Physics",
        adminId,
      },
      {
        text: "What is the chemical formula for water?",
        options: ["CO2", "H2O", "O2", "NaCl"],
        correctAnswer: "H2O",
        points: 10,
        round: rounds.find((r) => r.name === "Subjective")._id,
        category: "Chemistry",
        media: {
          type: "image",
          url: "https://dummyimage.com/600x400/00f/fff&text=Water",
        },
        adminId,
      },
      {
        text: "Who developed the theory of relativity?",
        options: ["Isaac Newton", "Albert Einstein", "Galileo", "Tesla"],
        correctAnswer: "Albert Einstein",
        points: 10,
        round: rounds.find((r) => r.name === "Subjective")._id,
        category: "Physics",
        media: {
          type: "video",
          url: "https://www.w3schools.com/html/mov_bbb.mp4",
        },
        adminId,
      },

      // Estimation Round
      {
        text: "Estimate the height of Mount Everest.",
        options: ["8848m", "8850m", "8840m", "8838m"],
        correctAnswer: "8848m",
        points: 10,
        round: rounds.find((r) => r.name === "Estimation")._id,
        category: "Geography",
        media: {
          type: "image",
          url: "https://dummyimage.com/600x400/ff9900/fff&text=Everest",
        },
        adminId,
      },
      {
        text: "Estimate the number of stars in the Milky Way.",
        options: ["1000000000", "10000000000", "100000000000", "1000000000000"],
        correctAnswer: "100000000000",
        points: 10,
        round: rounds.find((r) => r.name === "Estimation")._id,
        category: "Astronomy",
        media: {
          type: "image",
          url: "https://dummyimage.com/600x400/00ff00/000&text=Stars",
        },
        adminId,
      },
      {
        text: "Estimate the speed of a cheetah in km/h.",
        options: ["60", "80", "100", "120"],
        correctAnswer: "100",
        points: 10,
        round: rounds.find((r) => r.name === "Estimation")._id,
        category: "Biology",
        media: {
          type: "image",
          url: "https://dummyimage.com/600x400/0000ff/fff&text=Cheetah",
        },
        adminId,
      },

      // RapidFire Round
      {
        text: "Light travels fastest in which medium?",
        options: ["Glass", "Air", "Vacuum", "Water"],
        correctAnswer: "Vacuum",
        points: 10,
        round: rounds.find((r) => r.name === "RapidFire")._id,
        category: "Physics",
        media: {
          type: "video",
          url: "https://www.w3schools.com/html/mov_bbb.mp4",
        },
        adminId,
      },
      {
        text: "What is 15 × 12?",
        options: ["180", "150", "120", "175"],
        correctAnswer: "180",
        points: 10,
        round: rounds.find((r) => r.name === "RapidFire")._id,
        category: "Maths",
        adminId,
      },

      // Buzzer Round
      {
        text: "Which gas is produced when hydrochloric acid reacts with zinc?",
        options: ["Oxygen", "Nitrogen", "Hydrogen", "Carbon dioxide"],
        correctAnswer: "Hydrogen",
        points: 10,
        round: rounds.find((r) => r.name === "Buzzer")._id,
        category: "Chemistry",
        adminId,
      },
      {
        text: "Which country is known as the Land of the Rising Sun?",
        options: ["Nepal", "Japan", "India", "China"],
        correctAnswer: "Japan",
        points: 10,
        round: rounds.find((r) => r.name === "Buzzer")._id,
        category: "Culture",
        media: {
          type: "image",
          url: "https://dummyimage.com/600x400/ffff00/000&text=Japan",
        },
        adminId,
      },
    ];

    await Question.insertMany(questions);
    console.log("✅ Questions inserted successfully!");
    process.exit();
  } catch (err) {
    console.error("❌ Error inserting questions:", err);
    process.exit(1);
  }
};

seedQuestions();
