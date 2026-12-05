import type { SignupErrors } from '../types/form';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateSignup(name: string, email: string): SignupErrors {
    const errors: SignupErrors = {};

    if (!name.trim()) {
        errors.name = 'Please enter your name.';
    }

    if (!EMAIL_PATTERN.test(email.trim())) {
        errors.email = 'Please enter a valid email address.';
    }

    return errors;
}