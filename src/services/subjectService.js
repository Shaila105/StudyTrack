const subjectRepository = require("../repositories/subjectRepository");

// Validate subject information
function validateSubject(subject) {
    if (!subject || typeof subject !== "object") {
        return false;
    }

    if (typeof subject.name !== "string" || subject.name.trim() === "") {
        return false;
    }

    if (typeof subject.code !== "string" || subject.code.trim() === "") {
        return false;
    }

    return true;
}

// Create a new subject
async function createSubject(subject) {
    if (!validateSubject(subject)) {
        throw new Error("Invalid subject data");
    }

    return await subjectRepository.create(subject);
}

module.exports = {
    validateSubject,
    createSubject
};