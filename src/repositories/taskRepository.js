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

async function findAll() {
    const [rows] = await db.execute(
        "SELECT * FROM tasks ORDER BY due_date ASC"
    );

    return rows;
}

async function update(id, task) {
    const sql = `
        UPDATE tasks
        SET title = ?, description = ?, due_date = ?
        WHERE id = ?
    `;

    const [result] = await db.execute(sql, [
        task.title,
        task.description || "",
        task.dueDate,
        id
    ]);

    return result.affectedRows;
}
async function remove(id) {
    const [result] = await db.execute(
        "DELETE FROM tasks WHERE id = ?",
        [id]
    );

    return result.affectedRows;
}

async function updateStatus(id, status) {
    const [result] = await db.execute(
        "UPDATE tasks SET status = ? WHERE id = ?",
        [status, id]
    );

    return result.affectedRows;
}
module.exports = { create, findAll, update, remove, updateStatus };
