const { calculatePriority } = require("../../src/services/priorityService");

describe("Task Priority Strategy", () => {
    test("deadline strategy should give high priority to an urgent task", () => {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);

        const task = {
            title: "Urgent assignment",
            due_date: tomorrow.toISOString().slice(0, 10)
        };

        const result = calculatePriority(task, "deadline");

        expect(result.priority).toBe("High");
    });

    test("oldest strategy should give low priority to a newly created task", () => {
        const task = {
            title: "New task",
            created_at: new Date()
        };

        const result = calculatePriority(task, "oldest");

        expect(result.priority).toBe("Low");
    });

    test("should reject an unknown strategy", () => {
        expect(() => calculatePriority({}, "unknown"))
            .toThrow("Invalid priority strategy");
    });
});