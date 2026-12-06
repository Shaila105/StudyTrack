const profileRepository = require("../repositories/profileRepository");

function validateProfile(profile) {
    if (!profile || typeof profile !== "object") return false;

    if (typeof profile.fullName !== "string" || !profile.fullName.trim()) {
        return false;
    }

    if (typeof profile.studentId !== "string" || !profile.studentId.trim()) {
        return false;
    }

    if (typeof profile.department !== "string" || !profile.department.trim()) {
        return false;
    }

    if (
        profile.email &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)
    ) {
        return false;
    }

    return true;
}

async function createProfile(profile) {
    if (!validateProfile(profile)) {
        throw new Error("Invalid profile data");
    }

    return await profileRepository.create(profile);
}

module.exports = { validateProfile, createProfile };