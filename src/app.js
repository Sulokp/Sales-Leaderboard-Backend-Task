const express = require("express");
const cors = require("cors");
const path = require("path");

const salesRoutes = require("./routes/sales.routes");
const leaderboardRoutes = require("./routes/leaderboard.routes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));
app.use("/api/sales", salesRoutes);
app.use("/api/leaderboard", leaderboardRoutes);

module.exports = app;
