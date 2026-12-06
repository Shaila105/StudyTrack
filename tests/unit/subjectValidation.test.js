const { validateSubject } = require("../../src/services/subjectService");

describe("Subject Validation", () => {

    test("should accept valid subject data", () => {
        const subject = {
            name: "Software Engineering",
            code: "CSE3206",
            description: "Software Engineering Sessional"
        };

        expect(validateSubject(subject)).toBe(true);
    });

    test("should reject an empty subject name", () => {
        const subject = {
            name: "",
            code: "CSE3206"
        };

        expect(validateSubject(subject)).toBe(false);
    });

    test("should reject a missing subject code", () => {
        const subject = {
            name: "Software Engineering"
        };

        expect(validateSubject(subject)).toBe(false);
    });

    test("should reject an empty subject code", () => {
        const subject = {
            name: "Software Engineering",
            code: ""
        };

        expect(validateSubject(subject)).toBe(false);
    });

    test("should reject missing subject data", () => {
        expect(validateSubject(null)).toBe(false);
    });

});