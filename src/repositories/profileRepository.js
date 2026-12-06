const db = require("../config/database");

async function create(profile) {
    const [result] = await db.execute(
        `INSERT INTO student_profiles
        (full_name, student_id, department, semester, email)
        VALUES (?, ?, ?, ?, ?)`,
        [
            profile.fullName,
            profile.studentId,
            profile.department,
            profile.semester || "",
            profile.email || ""
        ]
    );

    return { id: result.insertId, ...profile };
}

async function findAll() {
    const [rows] = await db.execute(
        "SELECT * FROM student_profiles ORDER BY id DESC"
    );
    return rows;
}

async function findById(id) {
    const [rows] = await db.execute(
        "SELECT * FROM student_profiles WHERE id = ?",
        [id]
    );
    return rows[0];
}

async function update(id, profile) {
    const [result] = await db.execute(
        `UPDATE student_profiles
        SET full_name = ?, student_id = ?, department = ?,
            semester = ?, email = ?
        WHERE id = ?`,
        [
            profile.fullName,
            profile.studentId,
            profile.department,
            profile.semester || "",
            profile.email || "",
            id
        ]
    );

    return result.affectedRows;
}

async function remove(id) {
    const [result] = await db.execute(
        "DELETE FROM student_profiles WHERE id = ?",
        [id]
    );
    return result.affectedRows;
}

module.exports = { create, findAll, findById, update, remove };