const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cardsRouter = require("./routes/card");

const app = express();
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/cards", cardsRouter);
const authRouter = require("./routes/auth");
app.use("/api/auth", authRouter);

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/kanban", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB error:", err));

app.listen(5000, () => console.log("🚀 Server running on port 5000"));
