const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use((req, res, next) => {
  console.log(`🛠 Incoming Request: ${req.method} ${req.url}`);
  next();
});

app.get("/", (req, res) => res.send("Server root is working"));

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// CONNECT MONGO
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB error:", err));

// IMPORT ROUTES
const authRoutes = require("./routes/auth");
const favoriteRoutes = require("./routes/favorites");

// REGISTER ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/favorites", favoriteRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
