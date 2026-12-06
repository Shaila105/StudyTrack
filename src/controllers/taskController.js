const priorityService = require("../services/priorityService");
const {
    createTask,
    validateTask,
    completeTask: completeTaskService
} = require("../services/taskService");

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

// Complete a task and notify observers
async function completeTask(req, res) {
    try {
        const affectedRows = await completeTaskService(req.params.id);
        if (affectedRows === 0) {
            return res.status(404).json({
                message: "Task not found or already completed"
            });
        }

        res.status(200).json({
            message: "Task completed successfully"
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
}

// Calculate task priorities using the selected strategy
async function getTaskPriorities(req, res) {
    try {
        const strategy = req.query.strategy || "deadline";
        const tasks = await taskRepository.findAll();

        const prioritizedTasks = tasks.map(task =>
            priorityService.calculatePriority(task, strategy)
        );

        res.status(200).json({
            strategy,
            data: prioritizedTasks
        });
    } catch (error) {
        if (error.message === "Invalid priority strategy") {
            return res.status(400).json({ message: error.message });
        }

        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
}
module.exports = { addTask, getTasks, updateTask, deleteTask, completeTask,
    getTaskPriorities };