const { validateProfile } = require("../../src/services/profileService");

describe("Student Profile Validation", () => {
    test("should accept valid profile data", () => {
        expect(validateProfile({
            fullName: "Shaila",
            studentId: "2203105",
            department: "CSE",
            semester: "6th",
            email: "student@example.com"
        })).toBe(true);
    });

    test("should reject an empty name", () => {
        expect(validateProfile({
            fullName: "",
            studentId: "2203105",
            department: "CSE"
        })).toBe(false);
    });

    test("should reject a missing student ID", () => {
        expect(validateProfile({
            fullName: "Shaila",
            department: "CSE"
        })).toBe(false);
    });

    test("should reject an invalid email", () => {
        expect(validateProfile({
            fullName: "Shaila",
            studentId: "2203105",
            department: "CSE",
            email: "invalid-email"
        })).toBe(false);
    });

    test("should reject missing profile data", () => {
        expect(validateProfile(null)).toBe(false);
    });
});