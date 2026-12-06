const progressRepository = require("../repositories/progressRepository");

async function getProgressSummary() {
    return await progressRepository.getProgress();
}

module.exports = { getProgressSummary };