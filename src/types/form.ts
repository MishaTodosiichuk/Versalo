export type SignupField = 'name' | 'email';

export type SignupErrors = Partial<Record<SignupField, string>>;