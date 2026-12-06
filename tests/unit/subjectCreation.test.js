const subjectRepository = require("../../src/repositories/subjectRepository");
const { createSubject } = require("../../src/services/subjectService");

jest.mock("../../src/repositories/subjectRepository", () => ({
    create: jest.fn()
}));

describe("Subject Creation", () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    test("should create a subject successfully", async () => {
        const subject = {
            name: "Software Engineering",
            code: "CSE3206",
            description: "Software Engineering Sessional"
        };

        subjectRepository.create.mockResolvedValue({
            id: 1,
            ...subject
        });

        const result = await createSubject(subject);

        expect(subjectRepository.create).toHaveBeenCalledWith(subject);
        expect(result).toEqual({
            id: 1,
            ...subject
        });
    });

    test("should reject invalid subject data", async () => {
        const subject = {
            name: "",
            code: "CSE3206"
        };

        await expect(createSubject(subject))
            .rejects.toThrow("Invalid subject data");

        expect(subjectRepository.create).not.toHaveBeenCalled();
    });
});