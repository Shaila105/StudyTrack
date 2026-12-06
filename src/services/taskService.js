const taskEvents = require("../events/taskEvents");
const taskRepository = require("../repositories/taskRepository");

function validateTask(task) {

    if (!task || typeof task !== "object") {
        return false;
    }

    if (
        typeof task.title !== "string" ||
        task.title.trim() === ""
    ) {
        return false;
    }

    if (!task.dueDate || typeof task.dueDate !== "string") {
        return false;
    }

    const datePattern = /^\d{4}-\d{2}-\d{2}$/;

    if (!datePattern.test(task.dueDate)) {
        return false;
    }

    const date = new Date(`${task.dueDate}T00:00:00Z`);

    if (date.toISOString().slice(0, 10) !== task.dueDate) {
        return false;
    }

    return true;
}

async function createTask(task) {

    if (!validateTask(task)) {
        throw new Error("Invalid task data");
    }

    return await taskRepository.create(task);
}
async function completeTask(id) {
    const affectedRows = await taskRepository.updateStatus(id, "completed");

    if (affectedRows > 0) {
        try {
            taskEvents.emit("taskCompleted", Number(id));
        } catch (error) {
            console.error("Progress observer error:", error);
        }
    }

    return affectedRows;
}
module.exports = {
    validateTask,
    createTask,
    completeTask
};
