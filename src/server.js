const express = require("express");
const path = require("path");
require("dotenv").config();

const app = express();
app.use(express.json());

// Routes
app.use("/api/sales", require("./routes/sales.routes"));
app.use("/api/leaderboard", require("./routes/leaderboard.routes"));

// Serve frontend
app.use(express.static(path.join(__dirname, "../public")));
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
