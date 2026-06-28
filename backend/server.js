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
    message: "OrganiseMe Server Running",
    data: null,
  });
});



let PORT = parseInt(process.env.PORT, 10) || 8000;

function startServer(port) {
  const server = app.listen(port, () => {
    console.log(`Node Server Running on Port no ${port}`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`Port ${port} is busy. Trying port ${port + 1}...`);
      startServer(port + 1); 
    } else {
      console.error('Server error:', err);
    }
  });
}


startServer(PORT);
