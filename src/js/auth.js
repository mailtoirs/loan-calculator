const USERS_KEY = 'loanapp.users';
const SESSION_KEY = 'loanapp.session';

export function getUsers() {
    try {
        return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    } catch {
        return [];
    }
}

export function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getSession() {
    try {
        return JSON.parse(localStorage.getItem(SESSION_KEY));
    } catch {
        return null;
    }
}

export function setSession(email) {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ email, loggedInAt: Date.now() }));
}

export function clearSession() {
    localStorage.removeItem(SESSION_KEY);
}

export function isLoggedIn() {
    return !!getSession();
}

export function requireAuth() {
    if (!isLoggedIn()) {
        window.location.href = 'login.html';
    }
}

export function redirectIfAuthed() {
    if (isLoggedIn()) {
        window.location.href = 'loan.html';
    }
}

export function toast(message, type = 'success', durationMs = 3000) {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
    }
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
        el.style.opacity = '0';
        el.style.transition = 'opacity 0.3s';
        setTimeout(() => el.remove(), 300);
    }, durationMs);
}

export function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function register({ email, password, firstName, lastName, country }) {
    const users = getUsers();
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
        throw new Error('Email is already registered');
    }
    users.push({ email, password, firstName, lastName, country });
    saveUsers(users);
    setSession(email);
}

export function login({ email, password }) {
    const users = getUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!user) throw new Error('Invalid email or password');
    setSession(user.email);
}

export function logout() {
    clearSession();
    window.location.href = 'login.html';
}

export function currentUser() {
    const session = getSession();
    if (!session) return null;
    return getUsers().find(u => u.email === session.email) || null;
}