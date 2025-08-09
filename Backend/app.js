const express = require("express");
const path = require("path");
const dotenv = require("dotenv");
const { connectToDatabase } = require("./utils/db");

const cors = require("./middleware/cors");
const authRoutes = require("./routes/authRoutes");
const postRoutes = require("./routes/postRoutes");
const userRoutes = require("./routes/userRoutes");

dotenv.config({ path: path.resolve(__dirname, "../.env") });
const app = express();

const PORT = process.env.PORT || 1000;

// middleware
app.use(express.json({ limit: "1mb" }));
app.use(cors());

app.get("/", (req, res) => {
  res.send("Tweety API is running");
});

// routes
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/users", userRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res
    .status(err.status || 500)
    .json({ message: err.message || "Server error" });
});

connectToDatabase(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");
    app.listen(PORT, () => {
      console.log(`Server connected successfully on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB:", err.message);
    process.exit(1);
  });
