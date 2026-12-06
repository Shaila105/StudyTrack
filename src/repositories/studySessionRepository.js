const db = require("../config/database");

// Create a study session
async function create(session) {
    const sql = `
        INSERT INTO study_sessions
        (subject_id, topic, session_date, duration_minutes, notes)
        VALUES (?, ?, ?, ?, ?)
    `;

    const [result] = await db.execute(sql, [
        session.subjectId || null,
        session.topic,
        session.sessionDate,
        session.durationMinutes,
        session.notes || ""
    ]);

    return {
        id: result.insertId,
        ...session
    };
}

// Get all study sessions
async function findAll() {
    const sql = `
        SELECT
            study_sessions.*,
            subjects.name AS subject_name
        FROM study_sessions
        LEFT JOIN subjects
            ON study_sessions.subject_id = subjects.id
        ORDER BY session_date DESC
    `;

    const [rows] = await db.execute(sql);
    return rows;
}

// Update a study session
async function update(id, session) {
    const sql = `
        UPDATE study_sessions
        SET subject_id = ?, topic = ?, session_date = ?,
            duration_minutes = ?, notes = ?
        WHERE id = ?
    `;

    const [result] = await db.execute(sql, [
        session.subjectId || null,
        session.topic,
        session.sessionDate,
        session.durationMinutes,
        session.notes || "",
        id
    ]);

    return result.affectedRows;
}

// Delete a study session
async function remove(id) {
    const [result] = await db.execute(
        "DELETE FROM study_sessions WHERE id = ?",
        [id]
    );

    return result.affectedRows;
}

module.exports = {
    create,
    findAll,
    update,
    remove
};