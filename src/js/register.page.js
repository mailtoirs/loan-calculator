import { redirectIfAuthed, register, isValidEmail, toast } from './auth.js';

redirectIfAuthed();

const form = document.getElementById('register-form');

function setError(id, msg) {
    document.getElementById(`err-${id}`).textContent = msg || '';
}

function validate({ email, password, confirm, firstName, lastName, country }) {
    let ok = true;
    if (!email || !isValidEmail(email)) { setError('email', 'Enter a valid email'); ok = false; } else setError('email');
    if (!password || password.length < 8 || password.length > 12) { setError('password', 'Password must be 8–12 characters'); ok = false; } else setError('password');
    if (password !== confirm) { setError('confirm', 'Passwords do not match'); ok = false; } else setError('confirm');
    if (!firstName.trim()) { setError('firstName', 'First name is required'); ok = false; } else setError('firstName');
    if (!lastName.trim()) { setError('lastName', 'Last name is required'); ok = false; } else setError('lastName');
    if (!country) { setError('country', 'Select a country'); ok = false; } else setError('country');
    return ok;
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = {
        email: form.email.value.trim(),
        password: form.password.value,
        confirm: form.confirm.value,
        firstName: form.firstName.value.trim(),
        lastName: form.lastName.value.trim(),
        country: form.country.value
    };
    if (!validate(data)) return;
    try {
        register(data);
        toast('Registered successfully', 'success');
        setTimeout(() => { window.location.href = 'loan.html'; }, 2000);
    } catch (err) {
        setError('email', err.message);
        toast(err.message, 'error');
    }
});