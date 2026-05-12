require("dotenv").config();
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
// app.use(
  // cors({
  //   origin: (origin, callback) => {
  //     // Allow common Vite dev ports (5173, 5174, etc.)
  //     if (!origin) return callback(null, true);
  //     const isLocalVite =
  //       /^http:\/\/localhost:517\d$/.test(origin) ||
  //       /^http:\/\/127\.0\.0\.1:517\d$/.test(origin);
  //     if (isLocalVite) return callback(null, true);
  //     return callback(new Error("Not allowed by CORS"));
  //   },
  //   credentials: true,
  // })
  
// );


const allowedOrigins = [
  "http://localhost:5173",
  "http://10.72.90.1:5173"   // Replace with your actual local network IP and port
];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true
  })
);
app.use(express.json());

// MongoDB connection
// Prefer value from .env; fall back to the URI you provided if missing
const mongoUri =
  process.env.MONGO_URI ||
  "mongodb+srv://solankiayush491_db_user:NpcUTLKo72zMVjOU@hemophilia.650f5zt.mongodb.net/hemophilia?retryWrites=true&w=majority";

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
app.use("/api/assessment", require("./routes/assessment"));

const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`Server listening on port ${PORT}`);
// });

app.listen(5000, "0.0.0.0", () => {
  console.log("Server running on:");
  console.log("ENV CHECK:", process.env.MONGO_URI);
  console.log("Local: http://localhost:5000");
  console.log("Network: http://192.168.X.X:5000");
});

const API_KEY = process.env.API_KEY;

                        // 🤖 Gemini AI route
  app.post("/ai", async (req, res) => {
    const { message } = req.body;

    try {
        const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
        {
            method: "POST",
            headers: {
            "Content-Type": "application/json"
            },
            body: JSON.stringify({
            contents: [
                {
                role: "user",
                parts: [{ text: message }]
                }
            ]
            })
        }
        );

        const data = await response.json();

        console.log("Gemini raw response:", data);

        const reply =
        data?.candidates?.[0]?.content?.parts?.[0]?.text;

        res.json({
        reply: reply || "No response"
        });

    } catch (err) {
        console.error(err);
        res.json({ reply: "AI error ❌" });
    }
    });

    // test
    app.get("/", (req, res) => {
    res.send("Backend working ✅");
    });

    app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
    });

