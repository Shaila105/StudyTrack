const { validateTask } = require("../../src/services/taskService");

describe("Task Validation", () => {

    test("should accept a valid task", () => {
        const task = {
            title: "Complete SWE Assignment",
            description: "Finish the software engineering project",
            dueDate: "2026-12-15"
        };

        expect(validateTask(task)).toBe(true);
    });

    test("should reject an empty task title", () => {
        const task = {
            title: "",
            description: "Complete assignment",
            dueDate: "2026-12-15"
        };

        expect(validateTask(task)).toBe(false);
    });

    test("should reject a missing task title", () => {
        const task = {
            description: "Complete assignment",
            dueDate: "2026-12-15"
        };

        expect(validateTask(task)).toBe(false);
    });

    test("should reject a task without a due date", () => {
        const task = {
            title: "Complete assignment",
            description: "Finish the work"
        };

        expect(validateTask(task)).toBe(false);
    });

    test("should reject a task with an invalid due date", () => {
        const task = {
            title: "Complete assignment",
            description: "Finish the work",
            dueDate: "invalid-date"
        };

        expect(validateTask(task)).toBe(false);
    });

});