const subjectService = require("../services/subjectService");
const subjectRepository = require("../repositories/subjectRepository");

// Add a subject
async function addSubject(req, res) {
    try {
        const subject = await subjectService.createSubject(req.body);

        res.status(201).json({
            message: "Subject created successfully",
            data: subject
        });

    } catch (error) {
        if (error.message === "Invalid subject data") {
            return res.status(400).json({
                message: error.message
            });
        }

        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "Subject code already exists"
            });
        }

        console.error(error);
        res.status(500).json({
            message: "Internal server error"
        });
    }
}

// Get all subjects
async function getSubjects(req, res) {
    try {
        const subjects = await subjectRepository.findAll();

        res.status(200).json({
            data: subjects
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Internal server error"
        });
    }
}

// Update a subject
async function updateSubject(req, res) {
    try {
        if (!subjectService.validateSubject(req.body)) {
            return res.status(400).json({
                message: "Invalid subject data"
            });
        }

        const affectedRows = await subjectRepository.update(
            req.params.id,
            req.body
        );

        if (affectedRows === 0) {
            return res.status(404).json({
                message: "Subject not found"
            });
        }

        res.status(200).json({
            message: "Subject updated successfully"
        });

    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "Subject code already exists"
            });
        }

        console.error(error);
        res.status(500).json({
            message: "Internal server error"
        });
    }
}

// Delete a subject
async function deleteSubject(req, res) {
    try {
        const affectedRows = await subjectRepository.remove(req.params.id);

        if (affectedRows === 0) {
            return res.status(404).json({
                message: "Subject not found"
            });
        }

        res.status(200).json({
            message: "Subject deleted successfully"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Internal server error"
        });
    }
}

module.exports = {
    addSubject,
    getSubjects,
    updateSubject,
    deleteSubject
};