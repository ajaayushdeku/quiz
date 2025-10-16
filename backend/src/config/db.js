/*mongodb+srv://aayushbarsha124_db_user:ajiyush98@cluster0.vswcpfg.mongodb.net/quiz?retryWrites=true&w=majority&appName=Cluster0
 */

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
      "mongodb+srv://aayushbarsha124_db_user:ajiyush98@cluster0.vswcpfg.mongodb.net/quiz?retryWrites=true&w=majority&appName=Cluster0"
    );
    console.log(`MongoDB Connected`);
  } catch (error) {
    console.error("DB connection error: ", error);
    process.exit(1);
  }
};

module.exports = connectDB;
