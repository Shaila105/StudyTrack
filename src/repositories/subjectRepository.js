const db = require("../config/database");

// Add a new subject
async function create(subject) {
    const sql = `
        INSERT INTO subjects (name, code, description)
        VALUES (?, ?, ?)
    `;

    const [result] = await db.execute(sql, [
        subject.name,
        subject.code,
        subject.description || ""
    ]);

    return {
        id: result.insertId,
        ...subject
    };
}

// Get all subjects
async function findAll() {
    const [rows] = await db.execute(
        "SELECT * FROM subjects ORDER BY name ASC"
    );

    return rows;
}

// Update a subject
async function update(id, subject) {
    const sql = `
        UPDATE subjects
        SET name = ?, code = ?, description = ?
        WHERE id = ?
    `;

    const [result] = await db.execute(sql, [
        subject.name,
        subject.code,
        subject.description || "",
        id
    ]);

    return result.affectedRows;
}

// Delete a subject
async function remove(id) {
    const [result] = await db.execute(
        "DELETE FROM subjects WHERE id = ?",
        [id]
    );

    return result.affectedRows;
}

module.exports = { create, findAll, update, remove };