const express = require("express");

const {
    addTask,
    getTasks,
    updateTask,
    deleteTask,
    completeTask,
    getTaskPriorities
} = require("../controllers/taskController");

const router = express.Router();

router.post("/", addTask);
router.get("/", getTasks);
router.get("/priorities", getTaskPriorities);
router.patch("/:id/complete", completeTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

module.exports = router;