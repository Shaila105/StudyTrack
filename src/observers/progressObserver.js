const taskEvents = require("../events/taskEvents");
const progressRepository = require("../repositories/progressRepository");

taskEvents.on("taskCompleted", async (taskId) => {
    try {
        await progressRepository.refreshProgress();
        console.log(`Progress updated after task ${taskId} was completed.`);
    } catch (error) {
        console.error("Progress observer error:", error);
    }
});

module.exports = taskEvents;