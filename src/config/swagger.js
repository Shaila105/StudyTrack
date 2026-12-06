const swaggerJsdoc = require("swagger-jsdoc");

const options = {
    definition: {
        openapi: "3.0.0",

        info: {
            title: "StudyTrack API",
            version: "1.0.0",
            description: `
                StudyTrack is a student task and study management system.

                It provides APIs for:
                1. Student Profile Management
                2. Subject Management
                3. Task and Deadline Management
                4. Study Session Management
                5. Progress Tracking

                The API also supports task priority strategies
                and automatic progress updates when tasks are completed.
            `
        },

        servers: [
            {
                url: "http://localhost:3000",
                description: "Local Development Server"
            }
        ],

        tags: [
            {
                name: "Student Profile",
                description: "Manage student profiles"
            },
            {
                name: "Subjects",
                description: "Manage academic subjects"
            },
            {
                name: "Tasks",
                description: "Manage tasks and deadlines"
            },
            {
                name: "Study Sessions",
                description: "Manage study sessions"
            },
            {
                name: "Progress Tracking",
                description: "View study progress and statistics"
            }
        ],

        paths: {

            // =========================
            // STUDENT PROFILE
            // =========================

            "/api/profiles": {
                get: {
                    tags: ["Student Profile"],
                    summary: "Get all student profiles",
                    responses: {
                        200: {
                            description: "Profiles retrieved successfully"
                        }
                    }
                },

                post: {
                    tags: ["Student Profile"],
                    summary: "Create a student profile",

                    requestBody: {
                        required: true,
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    required: [
                                        "fullName",
                                        "studentId",
                                        "department"
                                    ],
                                    properties: {
                                        fullName: {
                                            type: "string",
                                            example: "Shaila"
                                        },
                                        studentId: {
                                            type: "string",
                                            example: "2203105"
                                        },
                                        department: {
                                            type: "string",
                                            example: "CSE"
                                        },
                                        semester: {
                                            type: "string",
                                            example: "6th"
                                        },
                                        email: {
                                            type: "string",
                                            example: "student@example.com"
                                        }
                                    }
                                }
                            }
                        }
                    },

                    responses: {
                        201: {
                            description: "Profile created successfully"
                        },
                        400: {
                            description: "Invalid profile data"
                        },
                        409: {
                            description: "Student ID already exists"
                        }
                    }
                }
            },

            "/api/profiles/{id}": {
                get: {
                    tags: ["Student Profile"],
                    summary: "Get a profile by ID",

                    parameters: [{
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "integer" }
                    }],

                    responses: {
                        200: {
                            description: "Profile retrieved successfully"
                        },
                        404: {
                            description: "Profile not found"
                        }
                    }
                },

                put: {
                    tags: ["Student Profile"],
                    summary: "Update a student profile",

                    parameters: [{
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "integer" }
                    }],

                    requestBody: {
                        required: true,
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    required: [
                                        "fullName",
                                        "studentId",
                                        "department"
                                    ],
                                    properties: {
                                        fullName: {
                                            type: "string",
                                            example: "Shaila"
                                        },
                                        studentId: {
                                            type: "string",
                                            example: "2203105"
                                        },
                                        department: {
                                            type: "string",
                                            example: "CSE"
                                        },
                                        semester: {
                                            type: "string",
                                            example: "6th"
                                        },
                                        email: {
                                            type: "string",
                                            example: "student@example.com"
                                        }
                                    }
                                }
                            }
                        }
                    },

                    responses: {
                        200: {
                            description: "Profile updated successfully"
                        },
                        404: {
                            description: "Profile not found"
                        }
                    }
                },

                delete: {
                    tags: ["Student Profile"],
                    summary: "Delete a student profile",

                    parameters: [{
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "integer" }
                    }],

                    responses: {
                        200: {
                            description: "Profile deleted successfully"
                        },
                        404: {
                            description: "Profile not found"
                        }
                    }
                }
            },

            // =========================
            // SUBJECT MANAGEMENT
            // =========================

            "/api/subjects": {
                get: {
                    tags: ["Subjects"],
                    summary: "Get all subjects",
                    responses: {
                        200: {
                            description: "Subjects retrieved successfully"
                        }
                    }
                },

                post: {
                    tags: ["Subjects"],
                    summary: "Create a subject",

                    requestBody: {
                        required: true,
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    required: ["name", "code"],
                                    properties: {
                                        name: {
                                            type: "string",
                                            example: "Software Engineering"
                                        },
                                        code: {
                                            type: "string",
                                            example: "CSE3206"
                                        },
                                        description: {
                                            type: "string",
                                            example: "Software Engineering Sessional"
                                        }
                                    }
                                }
                            }
                        }
                    },

                    responses: {
                        201: {
                            description: "Subject created successfully"
                        },
                        400: {
                            description: "Invalid subject data"
                        },
                        409: {
                            description: "Subject code already exists"
                        }
                    }
                }
            },

            "/api/subjects/{id}": {
                put: {
                    tags: ["Subjects"],
                    summary: "Update a subject",

                    parameters: [{
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "integer" }
                    }],

                    requestBody: {
                        required: true,
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    required: ["name", "code"],
                                    properties: {
                                        name: {
                                            type: "string",
                                            example: "Software Engineering"
                                        },
                                        code: {
                                            type: "string",
                                            example: "CSE3206"
                                        },
                                        description: {
                                            type: "string"
                                        }
                                    }
                                }
                            }
                        }
                    },

                    responses: {
                        200: {
                            description: "Subject updated successfully"
                        },
                        404: {
                            description: "Subject not found"
                        }
                    }
                },

                delete: {
                    tags: ["Subjects"],
                    summary: "Delete a subject",

                    parameters: [{
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "integer" }
                    }],

                    responses: {
                        200: {
                            description: "Subject deleted successfully"
                        },
                        404: {
                            description: "Subject not found"
                        }
                    }
                }
            },

            // =========================
            // TASK MANAGEMENT
            // =========================

            "/api/tasks": {
                get: {
                    tags: ["Tasks"],
                    summary: "Get all tasks",
                    responses: {
                        200: {
                            description: "Tasks retrieved successfully"
                        }
                    }
                },

                post: {
                    tags: ["Tasks"],
                    summary: "Create a task",

                    requestBody: {
                        required: true,
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    required: ["title", "dueDate"],
                                    properties: {
                                        title: {
                                            type: "string",
                                            example: "Complete SWE Assignment"
                                        },
                                        description: {
                                            type: "string",
                                            example: "Finish StudyTrack"
                                        },
                                        dueDate: {
                                            type: "string",
                                            format: "date",
                                            example: "2026-12-15"
                                        }
                                    }
                                }
                            }
                        }
                    },

                    responses: {
                        201: {
                            description: "Task created successfully"
                        },
                        400: {
                            description: "Invalid task data"
                        }
                    }
                }
            },

            "/api/tasks/{id}": {
                put: {
                    tags: ["Tasks"],
                    summary: "Update a task",

                    parameters: [{
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "integer" }
                    }],

                    requestBody: {
                        required: true,
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    required: ["title", "dueDate"],
                                    properties: {
                                        title: { type: "string" },
                                        description: { type: "string" },
                                        dueDate: {
                                            type: "string",
                                            format: "date"
                                        }
                                    }
                                }
                            }
                        }
                    },

                    responses: {
                        200: {
                            description: "Task updated successfully"
                        },
                        404: {
                            description: "Task not found"
                        }
                    }
                },

                delete: {
                    tags: ["Tasks"],
                    summary: "Delete a task",

                    parameters: [{
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "integer" }
                    }],

                    responses: {
                        200: {
                            description: "Task deleted successfully"
                        },
                        404: {
                            description: "Task not found"
                        }
                    }
                }
            },

            "/api/tasks/priorities": {
                get: {
                    tags: ["Tasks"],
                    summary: "Calculate task priorities using Strategy pattern",

                    parameters: [{
                        name: "strategy",
                        in: "query",
                        required: false,
                        schema: {
                            type: "string",
                            enum: ["deadline", "oldest"],
                            default: "deadline"
                        },
                        description: "Select the priority calculation strategy"
                    }],

                    responses: {
                        200: {
                            description: "Task priorities calculated successfully"
                        },
                        400: {
                            description: "Invalid priority strategy"
                        }
                    }
                }
            },

            "/api/tasks/{id}/complete": {
                patch: {
                    tags: ["Tasks"],
                    summary: "Complete a task and notify the Observer",

                    parameters: [{
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "integer" }
                    }],

                    responses: {
                        200: {
                            description: "Task completed and progress observer notified"
                        },
                        404: {
                            description: "Task not found"
                        }
                    }
                }
            },

            // =========================
            // STUDY SESSION MANAGEMENT
            // =========================

            "/api/study-sessions": {
                get: {
                    tags: ["Study Sessions"],
                    summary: "Get all study sessions",
                    responses: {
                        200: {
                            description: "Study sessions retrieved successfully"
                        }
                    }
                },

                post: {
                    tags: ["Study Sessions"],
                    summary: "Create a study session",

                    requestBody: {
                        required: true,
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    required: [
                                        "topic",
                                        "sessionDate",
                                        "durationMinutes"
                                    ],
                                    properties: {
                                        subjectId: {
                                            type: "integer",
                                            example: 2
                                        },
                                        topic: {
                                            type: "string",
                                            example: "Design Patterns"
                                        },
                                        sessionDate: {
                                            type: "string",
                                            format: "date",
                                            example: "2026-12-07"
                                        },
                                        durationMinutes: {
                                            type: "integer",
                                            example: 60
                                        },
                                        notes: {
                                            type: "string",
                                            example: "Studied Strategy Pattern"
                                        }
                                    }
                                }
                            }
                        }
                    },

                    responses: {
                        201: {
                            description: "Study session created successfully"
                        },
                        400: {
                            description: "Invalid session data or subject"
                        }
                    }
                }
            },

            "/api/study-sessions/{id}": {
                put: {
                    tags: ["Study Sessions"],
                    summary: "Update a study session",

                    parameters: [{
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "integer" }
                    }],

                    requestBody: {
                        required: true,
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    required: [
                                        "topic",
                                        "sessionDate",
                                        "durationMinutes"
                                    ],
                                    properties: {
                                        subjectId: { type: "integer" },
                                        topic: { type: "string" },
                                        sessionDate: {
                                            type: "string",
                                            format: "date"
                                        },
                                        durationMinutes: {
                                            type: "integer"
                                        },
                                        notes: { type: "string" }
                                    }
                                }
                            }
                        }
                    },

                    responses: {
                        200: {
                            description: "Study session updated successfully"
                        },
                        404: {
                            description: "Study session not found"
                        }
                    }
                },

                delete: {
                    tags: ["Study Sessions"],
                    summary: "Delete a study session",

                    parameters: [{
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "integer" }
                    }],

                    responses: {
                        200: {
                            description: "Study session deleted successfully"
                        },
                        404: {
                            description: "Study session not found"
                        }
                    }
                }
            },

            // =========================
            // PROGRESS TRACKING
            // =========================

            "/api/progress": {
                get: {
                    tags: ["Progress Tracking"],
                    summary: "Get student progress summary",

                    responses: {
                        200: {
                            description: "Progress retrieved successfully",

                            content: {
                                "application/json": {
                                    schema: {
                                        type: "object",
                                        properties: {
                                            message: {
                                                type: "string",
                                                example: "Progress retrieved successfully"
                                            },
                                            data: {
                                                type: "object",
                                                properties: {
                                                    completedTasks: {
                                                        type: "integer",
                                                        example: 5
                                                    },
                                                    totalTasks: {
                                                        type: "integer",
                                                        example: 10
                                                    },
                                                    pendingTasks: {
                                                        type: "integer",
                                                        example: 5
                                                    },
                                                    totalStudyMinutes: {
                                                        type: "integer",
                                                        example: 300
                                                    },
                                                    completionPercentage: {
                                                        type: "number",
                                                        example: 50
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    },

    apis: []
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;