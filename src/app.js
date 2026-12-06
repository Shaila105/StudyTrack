const express = require("express");
const path = require("path");
const swaggerUi = require("swagger-ui-express");

const taskRoutes = require("./routes/taskRoutes");
const subjectRoutes = require("./routes/subjectRoutes");
const studySessionRoutes = require("./routes/studySessionRoutes");
const profileRoutes = require("./routes/profileRoutes");
const progressRoutes = require("./routes/progressRoutes");

const swaggerSpec = require("./config/swagger");

// Register the progress observer
require("./observers/progressObserver");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

// Swagger documentation
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Application modules
app.use("/api/tasks", taskRoutes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/study-sessions", studySessionRoutes);
app.use("/api/profiles", profileRoutes);
app.use("/api/progress", progressRoutes);

app.get("/api", (req, res) => {
    res.status(200).json({
        message: "StudyTrack API is running",
        modules: [
            "Student Profile",
            "Subject Management",
            "Task Management",
            "Study Session Management",
            "Progress Tracking"
        ]
    });
});

module.exports = app;