const express = require("express");
const path = require("path");

const taskRoutes = require("./routes/taskRoutes");
const subjectRoutes = require("./routes/subjectRoutes");

const app = express();

// Middleware
app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, "../public")));

// API routes
app.use("/api/tasks", taskRoutes);
app.use("/api/subjects", subjectRoutes);

// API health check
app.get("/api", (req, res) => {
    res.status(200).json({
        message: "StudyTrack API is running"
    });
});

module.exports = app;