const express = require("express");
const path = require("path");
const taskRoutes = require("./routes/taskRoutes");

const app = express();

app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, "../public")));

// Task API
app.use("/api/tasks", taskRoutes);

// API status
app.get("/api", (req, res) => {
    res.status(200).json({
        message: "StudyTrack API is running"
    });
});

module.exports = app;