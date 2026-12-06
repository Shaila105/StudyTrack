const db = require("../config/database");

async function refreshProgress() {
    const [taskRows] = await db.execute(`
        SELECT
            COUNT(*) AS totalTasks,
            COALESCE(SUM(status = 'completed'), 0) AS completedTasks
        FROM tasks
    `);

    const [sessionRows] = await db.execute(`
        SELECT COALESCE(SUM(duration_minutes), 0) AS totalStudyMinutes
        FROM study_sessions
    `);

    const totalTasks = Number(taskRows[0].totalTasks);
    const completedTasks = Number(taskRows[0].completedTasks);
    const totalStudyMinutes = Number(sessionRows[0].totalStudyMinutes);

    await db.execute(`
        INSERT INTO progress
        (id, completed_tasks, total_tasks, total_study_minutes)
        VALUES (1, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
            completed_tasks = VALUES(completed_tasks),
            total_tasks = VALUES(total_tasks),
            total_study_minutes = VALUES(total_study_minutes)
    `, [completedTasks, totalTasks, totalStudyMinutes]);

    return {
        completedTasks,
        totalTasks,
        pendingTasks: totalTasks - completedTasks,
        totalStudyMinutes,
        completionPercentage: totalTasks === 0
            ? 0
            : Number(((completedTasks / totalTasks) * 100).toFixed(2))
    };
}

async function getProgress() {
    return await refreshProgress();
}

module.exports = { refreshProgress, getProgress };