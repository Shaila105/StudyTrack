const profileService = require("../services/profileService");
const profileRepository = require("../repositories/profileRepository");

async function addProfile(req, res) {
    try {
        const profile = await profileService.createProfile(req.body);

        res.status(201).json({
            message: "Student profile created successfully",
            data: profile
        });
    } catch (error) {
        if (error.message === "Invalid profile data") {
            return res.status(400).json({ message: error.message });
        }

        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "Student ID already exists"
            });
        }

        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
}

async function getProfiles(req, res) {
    try {
        const profiles = await profileRepository.findAll();
        res.status(200).json({ data: profiles });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
}

async function getProfile(req, res) {
    try {
        const profile = await profileRepository.findById(req.params.id);

        if (!profile) {
            return res.status(404).json({ message: "Profile not found" });
        }

        res.status(200).json({ data: profile });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
}

async function updateProfile(req, res) {
    try {
        if (!profileService.validateProfile(req.body)) {
            return res.status(400).json({ message: "Invalid profile data" });
        }

        const affectedRows = await profileRepository.update(
            req.params.id,
            req.body
        );

        if (!affectedRows) {
            return res.status(404).json({ message: "Profile not found" });
        }

        res.status(200).json({ message: "Profile updated successfully" });
    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "Student ID already exists"
            });
        }

        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
}

async function deleteProfile(req, res) {
    try {
        const affectedRows = await profileRepository.remove(req.params.id);

        if (!affectedRows) {
            return res.status(404).json({ message: "Profile not found" });
        }

        res.status(200).json({ message: "Profile deleted successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
}

module.exports = {
    addProfile,
    getProfiles,
    getProfile,
    updateProfile,
    deleteProfile
};