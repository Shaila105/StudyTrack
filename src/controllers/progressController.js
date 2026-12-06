const progressService = require("../services/progressService");

async function getProgress(req, res) {
    try {
        const progress = await progressService.getProgressSummary();

        res.status(200).json({
            message: "Progress retrieved successfully",
            data: progress
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
}

module.exports = { getProgress };