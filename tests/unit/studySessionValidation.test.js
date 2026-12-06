const {
    validateStudySession
} = require("../../src/services/studySessionService");

describe("Study Session Validation", () => {

    test("should accept valid study session data", () => {
        const session = {
            subjectId: 1,
            topic: "Design Patterns",
            sessionDate: "2026-12-07",
            durationMinutes: 60,
            notes: "Studied Observer Pattern"
        };

        expect(validateStudySession(session)).toBe(true);
    });

    test("should accept a session without a subject", () => {
        const session = {
            topic: "Operating Systems",
            sessionDate: "2026-12-07",
            durationMinutes: 45
        };

        expect(validateStudySession(session)).toBe(true);
    });

    test("should reject an empty topic", () => {
        const session = {
            topic: "",
            sessionDate: "2026-12-07",
            durationMinutes: 60
        };

        expect(validateStudySession(session)).toBe(false);
    });

    test("should reject an invalid date", () => {
        const session = {
            topic: "Database",
            sessionDate: "2026-15-40",
            durationMinutes: 60
        };

        expect(validateStudySession(session)).toBe(false);
    });

    test("should reject zero or negative duration", () => {
        const session = {
            topic: "Networking",
            sessionDate: "2026-12-07",
            durationMinutes: 0
        };

        expect(validateStudySession(session)).toBe(false);
    });

    test("should reject a non-numeric duration", () => {
        const session = {
            topic: "Networking",
            sessionDate: "2026-12-07",
            durationMinutes: "one hour"
        };

        expect(validateStudySession(session)).toBe(false);
    });

    test("should reject a missing topic", () => {
        const session = {
            sessionDate: "2026-12-07",
            durationMinutes: 60
        };

        expect(validateStudySession(session)).toBe(false);
    });

    test("should reject missing session data", () => {
        expect(validateStudySession(null)).toBe(false);
    });

});