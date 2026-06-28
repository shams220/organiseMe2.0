const express = require("express");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const connectDB = require("./config/db");

//env config
dotenv.config();

//DB CONNECTION
connectDB();

// rest object
const app = express();

//middlewares
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

//routes
app.use("/api/auth", require("./routes/authRoute"));
app.use("/api/tasks", require("./routes/taskRoute"));
app.use("/api/admin", require("./routes/adminRoute"));

app.get("/", (req, res) => {
  res.status(200).send({
    success: true,
    message: "MernCrud Server Running",
    data: null,
  });
});

//port
const PORT = process.env.PORT || 8000;

//listen
app.listen(PORT, () => {
  console.log(`Node Server Running on Port no ${PORT}`);
});
