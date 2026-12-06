
const API = "http://localhost:3000/api";

// Navigation
const navButtons = document.querySelectorAll(".nav-btn");
const pages = document.querySelectorAll(".page");

navButtons.forEach(button => {
    button.addEventListener("click", () => {
        navButtons.forEach(btn => btn.classList.remove("active"));
        pages.forEach(page => page.classList.remove("active"));

        button.classList.add("active");

        const pageName = button.dataset.page;
        document.getElementById(pageName).classList.add("active");

        document.getElementById("page-title").textContent =
            button.textContent;

        loadPage(pageName);
    });
});

// API request helper
async function apiRequest(url, method = "GET", data = null) {
    const options = {
        method,
        headers: {
            "Content-Type": "application/json"
        }
    };

    if (data) {
        options.body = JSON.stringify(data);
    }

    const response = await fetch(`${API}${url}`, options);

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Something went wrong");
    }

    return result;
}

function showError(error) {
    alert(error.message || "An error occurred");
}

function getData(result) {
    return result.data || [];
}

// Load selected page
function loadPage(page) {
    const loaders = {
        dashboard: loadDashboard,
        tasks: loadTasks,
        subjects: loadSubjects,
        sessions: loadSessions,
        profile: loadProfile,
        progress: loadProgress
    };

    if (loaders[page]) {
        loaders[page]().catch(showError);
    }
}

// Dashboard
async function loadDashboard() {
    const [tasksResult, subjectsResult, progressResult] =
        await Promise.all([
            apiRequest("/tasks"),
            apiRequest("/subjects"),
            apiRequest("/progress")
        ]);

    const tasks = getData(tasksResult);
    const subjects = getData(subjectsResult);

    const progress = progressResult.data || progressResult;

    document.getElementById("total-tasks").textContent =
        tasks.length;

    document.getElementById("completed-tasks").textContent =
        tasks.filter(task => task.status === "completed").length;

    document.getElementById("total-subjects").textContent =
        subjects.length;

    document.getElementById("study-time").textContent =
        `${progress.total_study_minutes || 0} min`;
}

// TASK MANAGEMENT

document.getElementById("task-form").addEventListener("submit", async event => {
    event.preventDefault();

    try {
        await apiRequest("/tasks", "POST", {
            title: document.getElementById("task-title").value,
            description: document.getElementById("task-description").value,
            dueDate: document.getElementById("task-date").value
        });

        event.target.reset();
        alert("Task added successfully!");

        await loadTasks();
    } catch (error) {
        showError(error);
    }
});

async function loadTasks() {
    const result = await apiRequest("/tasks");
    const tasks = getData(result);
    const container = document.getElementById("task-list");

    container.innerHTML = "";

    if (!tasks.length) {
        container.innerHTML = '<p class="empty-message">No tasks found.</p>';
        return;
    }

    tasks.forEach(task => {
        const card = document.createElement("div");
        card.className = "data-card";

        const title = document.createElement("h3");
        title.textContent = task.title;

        const description = document.createElement("p");
        description.textContent = task.description || "No description";

        const dueDate = document.createElement("p");
        dueDate.textContent = `Due date: ${task.due_date}`;

        const status = document.createElement("span");
        status.className = "status";
        status.textContent = task.status || "pending";

        card.append(title, description, dueDate, status);

        if (task.status !== "completed") {
            const completeButton = document.createElement("button");
            completeButton.className = "action-btn";
            completeButton.textContent = "Complete";

            completeButton.addEventListener("click", async () => {
                try {
                    await apiRequest(`/tasks/${task.id}/complete`, "PATCH");
                    await loadTasks();
                    await loadDashboard();
                } catch (error) {
                    showError(error);
                }
            });

            card.appendChild(completeButton);
        }

        const deleteButton = document.createElement("button");
        deleteButton.className = "action-btn delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", async () => {
            if (!confirm("Delete this task?")) return;

            try {
                await apiRequest(`/tasks/${task.id}`, "DELETE");
                await loadTasks();
                await loadDashboard();
            } catch (error) {
                showError(error);
            }
        });

        card.appendChild(deleteButton);
        container.appendChild(card);
    });
}

// SUBJECT MANAGEMENT

document.getElementById("subject-form").addEventListener("submit", async event => {
    event.preventDefault();

    try {
        await apiRequest("/subjects", "POST", {
            name: document.getElementById("subject-name").value,
            code: document.getElementById("subject-code").value,
            description: document.getElementById("subject-description").value
        });

        event.target.reset();
        alert("Subject added successfully!");

        await loadSubjects();
        await loadDashboard();
    } catch (error) {
        showError(error);
    }
});

async function loadSubjects() {
    const result = await apiRequest("/subjects");
    const subjects = getData(result);
    const container = document.getElementById("subject-list");

    const select = document.getElementById("session-subject");
    const selectedValue = select.value;

    container.innerHTML = "";
    select.innerHTML = '<option value="">Select Subject (Optional)</option>';

    if (!subjects.length) {
        container.innerHTML = '<p class="empty-message">No subjects found.</p>';
    }

    subjects.forEach(subject => {
        const option = document.createElement("option");
        option.value = subject.id;
        option.textContent = `${subject.code} - ${subject.name}`;
        select.appendChild(option);

        const card = document.createElement("div");
        card.className = "data-card";

        const title = document.createElement("h3");
        title.textContent = subject.name;

        const code = document.createElement("p");
        code.textContent = `Code: ${subject.code}`;

        const description = document.createElement("p");
        description.textContent = subject.description || "No description";

        const deleteButton = document.createElement("button");
        deleteButton.className = "action-btn delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", async () => {
            if (!confirm("Delete this subject?")) return;

            try {
                await apiRequest(`/subjects/${subject.id}`, "DELETE");
                await loadSubjects();
                await loadSessions();
                await loadDashboard();
            } catch (error) {
                showError(error);
            }
        });

        card.append(title, code, description, deleteButton);
        container.appendChild(card);
    });

    select.value = selectedValue;
}

// STUDY SESSION MANAGEMENT

document.getElementById("session-form").addEventListener("submit", async event => {
    event.preventDefault();

    try {
        const subjectValue =
            document.getElementById("session-subject").value;

        await apiRequest("/study-sessions", "POST", {
            subjectId: subjectValue ? Number(subjectValue) : null,
            topic: document.getElementById("session-topic").value,
            sessionDate: document.getElementById("session-date").value,
            durationMinutes: Number(
                document.getElementById("session-duration").value
            ),
            notes: document.getElementById("session-notes").value
        });

        event.target.reset();
        alert("Study session added successfully!");

        await loadSessions();
        await loadDashboard();
        await loadProgress();
    } catch (error) {
        showError(error);
    }
});

async function loadSessions() {
    const result = await apiRequest("/study-sessions");
    const sessions = getData(result);
    const container = document.getElementById("session-list");

    container.innerHTML = "";

    if (!sessions.length) {
        container.innerHTML = '<p class="empty-message">No study sessions found.</p>';
        return;
    }

    sessions.forEach(session => {
        const card = document.createElement("div");
        card.className = "data-card";

        const title = document.createElement("h3");
        title.textContent = session.topic;

        const subject = document.createElement("p");
        subject.textContent = `Subject: ${session.subject_name || "Not assigned"}`;

        const date = document.createElement("p");
        date.textContent = `Date: ${session.session_date}`;

        const duration = document.createElement("p");
        duration.textContent = `Duration: ${session.duration_minutes} minutes`;

        const notes = document.createElement("p");
        notes.textContent = `Notes: ${session.notes || "None"}`;

        const deleteButton = document.createElement("button");
        deleteButton.className = "action-btn delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", async () => {
            if (!confirm("Delete this study session?")) return;

            try {
                await apiRequest(`/study-sessions/${session.id}`, "DELETE");
                await loadSessions();
                await loadDashboard();
                await loadProgress();
            } catch (error) {
                showError(error);
            }
        });

        card.append(title, subject, date, duration, notes, deleteButton);
        container.appendChild(card);
    });
}

// STUDENT PROFILE

document.getElementById("profile-form").addEventListener("submit", async event => {
    event.preventDefault();

    try {
        await apiRequest("/profiles", "POST", {
            fullName: document.getElementById("profile-name").value,
            studentId: document.getElementById("profile-student-id").value,
            department: document.getElementById("profile-department").value,
            semester: document.getElementById("profile-semester").value,
            email: document.getElementById("profile-email").value
        });

        event.target.reset();
        alert("Profile saved successfully!");

        await loadProfile();
    } catch (error) {
        showError(error);
    }
});

async function loadProfile() {
    const result = await apiRequest("/profiles");
    const profiles = getData(result);
    const container = document.getElementById("profile-details");

    container.innerHTML = "";

    if (!profiles.length) {
        container.textContent = "No student profile found.";
        return;
    }

    profiles.forEach(profile => {
        const card = document.createElement("div");
        card.className = "data-card";

        const details = [
            `Name: ${profile.full_name}`,
            `Student ID: ${profile.student_id}`,
            `Department: ${profile.department}`,
            `Semester: ${profile.semester || "Not provided"}`,
            `Email: ${profile.email || "Not provided"}`
        ];

        details.forEach(detail => {
            const paragraph = document.createElement("p");
            paragraph.textContent = detail;
            card.appendChild(paragraph);
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "action-btn delete-btn";
        deleteButton.textContent = "Delete Profile";

        deleteButton.addEventListener("click", async () => {
            if (!confirm("Delete this profile?")) return;

            try {
                await apiRequest(`/profiles/${profile.id}`, "DELETE");
                await loadProfile();
            } catch (error) {
                showError(error);
            }
        });

        card.appendChild(deleteButton);
        container.appendChild(card);
    });
}

// PROGRESS

async function loadProgress() {
    const result = await apiRequest("/progress");
    const progress = result.data || result;
    const container = document.getElementById("progress-details");

    container.innerHTML = `
        <p><strong>Completed Tasks:</strong> ${progress.completed_tasks || 0}</p>
        <p><strong>Total Tasks:</strong> ${progress.total_tasks || 0}</p>
        <p><strong>Total Study Time:</strong> ${progress.total_study_minutes || 0} minutes</p>
    `;
}

// Initial dashboard load
loadDashboard().catch(showError);
