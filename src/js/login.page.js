import { redirectIfAuthed, login, toast } from './auth.js';

redirectIfAuthed();

const form = document.getElementById('login-form');
const errEl = document.getElementById('form-error');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    errEl.textContent = '';
    try {
        login({ email: form.email.value.trim(), password: form.password.value });
        toast('Signed in', 'success');
        setTimeout(() => { window.location.href = 'loan.html'; }, 1500);
    } catch (err) {
        errEl.textContent = err.message;
        toast(err.message, 'error');
    }
});