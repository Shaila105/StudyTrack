const studySessionRepository = require("../../src/repositories/studySessionRepository");
const {
    createStudySession
} = require("../../src/services/studySessionService");

jest.mock("../../src/repositories/studySessionRepository", () => ({
    create: jest.fn()
}));

describe("Study Session Creation", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test("should create a study session successfully", async () => {
        const session = {
            subjectId: 2,
            topic: "Design Patterns",
            sessionDate: "2026-12-07",
            durationMinutes: 60,
            notes: "Studied Strategy Pattern"
        };

        studySessionRepository.create.mockResolvedValue({
            id: 3,
            ...session
        });

        const result = await createStudySession(session);

        expect(studySessionRepository.create).toHaveBeenCalledWith(session);
        expect(result).toEqual({ id: 3, ...session });
    });

    test("should reject invalid study session data", async () => {
        const session = {
            topic: "",
            sessionDate: "2026-12-07",
            durationMinutes: 60
        };

        await expect(createStudySession(session))
            .rejects.toThrow("Invalid study session data");

        expect(studySessionRepository.create).not.toHaveBeenCalled();
    });
});