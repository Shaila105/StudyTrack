const express = require("express");

const {
    addStudySession,
    getStudySessions,
    updateStudySession,
    deleteStudySession
} = require("../controllers/studySessionController");

const router = express.Router();

router.post("/", addStudySession);
router.get("/", getStudySessions);
router.put("/:id", updateStudySession);
router.delete("/:id", deleteStudySession);

module.exports = router;