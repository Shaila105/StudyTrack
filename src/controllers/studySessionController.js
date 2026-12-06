const studySessionService = require("../services/studySessionService");
const studySessionRepository = require("../repositories/studySessionRepository");

// Add a study session
async function addStudySession(req, res) {
    try {
        const session = await studySessionService.createStudySession(req.body);

        res.status(201).json({
            message: "Study session created successfully",
            data: session
        });

    } catch (error) {
        if (error.message === "Invalid study session data") {
            return res.status(400).json({
                message: error.message
            });
        }

        if (error.code === "ER_NO_REFERENCED_ROW_2") {
            return res.status(400).json({
                message: "Subject does not exist"
            });
        }

        console.error(error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
}

// Get all study sessions
async function getStudySessions(req, res) {
    try {
        const sessions = await studySessionRepository.findAll();

        res.status(200).json({
            data: sessions
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
}

// Update a study session
async function updateStudySession(req, res) {
    try {
        if (!studySessionService.validateStudySession(req.body)) {
            return res.status(400).json({
                message: "Invalid study session data"
            });
        }

        const affectedRows = await studySessionRepository.update(
            req.params.id,
            req.body
        );

        if (affectedRows === 0) {
            return res.status(404).json({
                message: "Study session not found"
            });
        }

        res.status(200).json({
            message: "Study session updated successfully"
        });

    } catch (error) {
        if (error.code === "ER_NO_REFERENCED_ROW_2") {
            return res.status(400).json({
                message: "Subject does not exist"
            });
        }

        console.error(error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
}

// Delete a study session
async function deleteStudySession(req, res) {
    try {
        const affectedRows = await studySessionRepository.remove(
            req.params.id
        );

        if (affectedRows === 0) {
            return res.status(404).json({
                message: "Study session not found"
            });
        }

        res.status(200).json({
            message: "Study session deleted successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
}

module.exports = {
    addStudySession,
    getStudySessions,
    updateStudySession,
    deleteStudySession
};