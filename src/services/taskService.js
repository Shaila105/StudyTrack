
function validateTask(task) {

    // Check whether task exists
    if (!task || typeof task !== "object") {
        return false;
    }

    // Check task title
    if (
        typeof task.title !== "string" ||
        task.title.trim() === ""
    ) {
        return false;
    }

    // Check due date
    if (!task.dueDate || typeof task.dueDate !== "string") {
        return false;
    }

    // Check date format and validity (YYYY-MM-DD)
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

module.exports = { validateTask };
