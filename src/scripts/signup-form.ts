import type { SignupField } from '../types/form';
import { trackLead } from '../utils/tracking';
import { validateSignup } from '../utils/validation';

const FIELDS: SignupField[] = ['name', 'email'];

const form = document.querySelector<HTMLFormElement>('#signup-form');
const success = document.querySelector<HTMLElement>('#signup-success');

if (form && success) {
    initSignupForm(form, success);
}

function initSignupForm(form: HTMLFormElement, success: HTMLElement) {
    const submitButton = form.querySelector<HTMLButtonElement>('button[type="submit"]');

    function getInput(field: SignupField) {
        return form.querySelector<HTMLInputElement>(`#signup-${field}`);
    }

    function setError(field: SignupField, message?: string) {
        const input = getInput(field);
        const error = form.querySelector<HTMLElement>(`#signup-${field}-error`);
        if (!input || !error) return;

        error.textContent = message ?? '';
        error.hidden = !message;

        if (message) {
            input.setAttribute('aria-invalid', 'true');
        } else {
            input.removeAttribute('aria-invalid');
        }
    }

    form.addEventListener('input', (event) => {
        const target = event.target;
        if (target instanceof HTMLInputElement && FIELDS.includes(target.name as SignupField)) {
            setError(target.name as SignupField);
        }
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const data = new FormData(form);
        const errors = validateSignup(String(data.get('name') ?? ''), String(data.get('email') ?? ''));

        FIELDS.forEach((field) => setError(field, errors[field]));

        const firstInvalid = FIELDS.find((field) => errors[field]);
        if (firstInvalid) {
            success.hidden = true;
            getInput(firstInvalid)?.focus();
            return;
        }

        success.hidden = false;
        trackLead();
        form.reset();
        if (submitButton) submitButton.disabled = true;
    });
}