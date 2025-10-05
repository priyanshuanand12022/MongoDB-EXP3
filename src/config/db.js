const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://priyanshuanand12022_db_user:SQqKkufi9ZASpROF@cluster0.tqrpxop.mongodb.net/"
    );
    console.log("MongoDB Connected...");
  } catch (err) {
    console.error("DB Connection Failed:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
