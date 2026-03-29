const API_URL = 'http://localhost:8000/api';

export const fetchActivityLogs = async () => {
    const res = await fetch(`${API_URL}/activity_logs/`);
    if (!res.ok) throw new Error("Failed to fetch activity logs");
    return res.json();
};

export const createActivityLog = async (log) => {
    const res = await fetch(`${API_URL}/activity_logs/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(log),
    });
    return res.json();
};

export const fetchTasks = async () => {
    const res = await fetch(`${API_URL}/tasks/`);
    if (!res.ok) throw new Error("Failed to fetch tasks");
    return res.json();
};

export const createTask = async (task) => {
    const res = await fetch(`${API_URL}/tasks/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(task),
    });
    return res.json();
};

export const updateTask = async (id, updates) => {
    const res = await fetch(`${API_URL}/tasks/${id}/`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
    });
    return res.json();
};

export const fetchTimerSessions = async () => {
    const res = await fetch(`${API_URL}/sessions/`);
    if (!res.ok) throw new Error("Failed to fetch sessions");
    return res.json();
};

export const createTimerSession = async (session) => {
    const res = await fetch(`${API_URL}/sessions/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(session),
    });
    return res.json();
};

export const fetchCycleEvents = async () => {
    const res = await fetch(`${API_URL}/cycles/`);
    if (!res.ok) throw new Error("Failed to fetch cycle events");
    return res.json();
};
