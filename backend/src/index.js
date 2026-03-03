require("dotenv").config();
console.log("ENV CHECK:", process.env.MONGODB_URI);
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const authRoutes = require("./routes/auth");
const profileRoutes = require("./routes/profile");
const hemophiliaDetailsRoutes = require("./routes/hemophiliaDetails");
const chatbotRoutes = require("./routes/chatbot");
const reportRoutes = require("./routes/reports");

const app = express();

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());

// MongoDB connection
// Prefer value from .env; fall back to the URI you provided if missing
const mongoUri =
  process.env.MONGODB_URI ||
  "mongodb+srv://P:P0609@cluster0.bfmaskq.mongodb.net/authDB?retryWrites=true&w=majority";

if (!mongoUri) {
  console.error(
    "MONGODB_URI is not set. Please set it in .env or update src/index.js."
  );
}

mongoose
  .connect(mongoUri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("Connected to MongoDB Atlas");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
  });

// Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/hemophilia-details", hemophiliaDetailsRoutes);
app.use("/api/chatbot", chatbotRoutes);
app.use("/api/reports", reportRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

