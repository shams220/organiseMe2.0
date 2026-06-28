const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log(`Connected To Mongodb ${mongoose.connection.host}`);
  } catch (error) {
    console.log(`Mongodb Error ${error}`);
    process.exit(1);
  }
};

module.exports = connectDB;
