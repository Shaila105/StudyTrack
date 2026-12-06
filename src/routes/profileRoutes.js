const express = require("express");

const {
    addProfile,
    getProfiles,
    getProfile,
    updateProfile,
    deleteProfile
} = require("../controllers/profileController");

const router = express.Router();

router.post("/", addProfile);
router.get("/", getProfiles);
router.get("/:id", getProfile);
router.put("/:id", updateProfile);
router.delete("/:id", deleteProfile);

module.exports = router;