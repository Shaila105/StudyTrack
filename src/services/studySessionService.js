const studySessionRepository = require("../repositories/studySessionRepository");

// Validate study session data
function validateStudySession(session) {
    if (!session || typeof session !== "object") {
        return false;
    }

    if (
        typeof session.topic !== "string" ||
        session.topic.trim() === ""
    ) {
        return false;
    }

    if (
        typeof session.sessionDate !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(session.sessionDate)
    ) {
        return false;
    }

    const date = new Date(`${session.sessionDate}T00:00:00Z`);

    if (
        Number.isNaN(date.getTime()) ||
        date.toISOString().slice(0, 10) !== session.sessionDate
    ) {
        return false;
    }

    if (
        !Number.isInteger(session.durationMinutes) ||
        session.durationMinutes <= 0
    ) {
        return false;
    }

    if (
        session.subjectId !== undefined &&
        session.subjectId !== null &&
        (!Number.isInteger(Number(session.subjectId)) ||
            Number(session.subjectId) <= 0)
    ) {
        return false;
    }

    return true;
}

// Create a study session
async function createStudySession(session) {
    if (!validateStudySession(session)) {
        throw new Error("Invalid study session data");
    }

    return await studySessionRepository.create(session);
}

module.exports = {
    validateStudySession,
    createStudySession
};