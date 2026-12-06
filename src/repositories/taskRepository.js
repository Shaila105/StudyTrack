
const db = require("../config/database");

async function create(task) {
    const sql = `
        INSERT INTO tasks (title, description, due_date)
        VALUES (?, ?, ?)
    `;

    const [result] = await db.execute(sql, [
        task.title,
        task.description || "",
        task.dueDate
    ]);

    return {
        id: result.insertId,
        ...task
    };
}

module.exports = { create };
