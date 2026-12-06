
const taskRepository = require("../../src/repositories/taskRepository");
const { createTask } = require("../../src/services/taskService");

jest.mock("../../src/repositories/taskRepository", () => ({
    create: jest.fn()
}));

describe("Task Creation", () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    test("should create a task successfully", async () => {

        const task = {
            title: "Complete SWE Assignment",
            description: "Finish the project",
            dueDate: "2026-12-15"
        };

        taskRepository.create.mockResolvedValue({
            id: 1,
            ...task
        });

        const result = await createTask(task);

        expect(taskRepository.create).toHaveBeenCalledWith(task);

        expect(result).toEqual({
            id: 1,
            ...task
        });
    });

    test("should reject an invalid task", async () => {

        const task = {
            title: "",
            description: "Invalid task",
            dueDate: "2026-12-15"
        };

        await expect(createTask(task))
            .rejects.toThrow("Invalid task data");

        expect(taskRepository.create).not.toHaveBeenCalled();
    });

});
