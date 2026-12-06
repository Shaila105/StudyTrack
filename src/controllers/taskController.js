const { createTask, validateTask } = require("../services/taskService");

const taskRepository = require("../repositories/taskRepository");

async function addTask(req, res) {
    try {
        const task = await createTask(req.body);

        res.status(201).json({
            message: "Task created successfully",
            data: task
        });

    } catch (error) {
        if (error.message === "Invalid task data") {
            return res.status(400).json({
                message: error.message
            });
        }

        console.error(error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
}

async function getTasks(req, res) {
    try {
        const tasks = await taskRepository.findAll();

        res.status(200).json({
            data: tasks
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
}
async function updateTask(req, res) {
    try {
        if (!validateTask(req.body)) {
    return res.status(400).json({
        message: "Invalid task data"
    });
}
        const affectedRows = await taskRepository.update(
            req.params.id,
            req.body
        );

        if (affectedRows === 0) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task updated successfully"
        });

    } catch (error) {
        if (error.message === "Invalid task data") {
            return res.status(400).json({
                message: error.message
            });
        }

        console.error(error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
}
async function deleteTask(req, res) {
    try {
        const affectedRows = await taskRepository.remove(req.params.id);

        if (affectedRows === 0) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
}
module.exports = { addTask, getTasks, updateTask, deleteTask };