const strategies = require("../strategies/taskPriorityStrategies");

function calculatePriority(task, strategyName = "deadline") {
    const strategy = strategies[strategyName];

    if (!strategy) {
        throw new Error("Invalid priority strategy");
    }

    return {
        ...task,
        priority: strategy(task)
    };
}

module.exports = { calculatePriority };