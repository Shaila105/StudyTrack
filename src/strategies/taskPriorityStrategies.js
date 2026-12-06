function deadlineStrategy(task) {
    const dueDate = new Date(`${task.due_date || task.dueDate}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const daysLeft = Math.ceil(
        (dueDate - today) / (1000 * 60 * 60 * 24)
    );

    if (daysLeft <= 2) return "High";
    if (daysLeft <= 7) return "Medium";
    return "Low";
}

function oldestTaskStrategy(task) {
    const createdDate = new Date(task.created_at);
    const today = new Date();

    const daysOld = Math.floor(
        (today - createdDate) / (1000 * 60 * 60 * 24)
    );

    if (daysOld >= 7) return "High";
    if (daysOld >= 3) return "Medium";
    return "Low";
}

module.exports = {
    deadline: deadlineStrategy,
    oldest: oldestTaskStrategy
};