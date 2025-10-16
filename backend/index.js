const express = require("express");
const connectDB = require("./src/config/db");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

// Import routes
const userRoutes = require("./src/routes/users");
const questionRoutes = require("./src/routes/questions");
const roundRoutes = require("./src/routes/rounds");
const teamRoutes = require("./src/routes/teams");
const quizRoutes = require("./src/routes/quizzes"); // new

// Use routes
app.use("/api/users", userRoutes);
app.use("/api/questions", questionRoutes);
app.use("/api/rounds", roundRoutes);
app.use("/api/teams", teamRoutes);
app.use("/api/quizzes", quizRoutes); // new

app.listen(4000, () => {
  console.log("Server running on port 4000");
});
