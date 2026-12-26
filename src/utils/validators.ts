export const MIN_PASSWORD_LENGTH = 8;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type FormErrors<T> = Partial<Record<keyof T, string>>;

// Des « type » et non des « interface » : useForm exige un Record<string, string>.
export type SignUpValues = {
  name: string;
  email: string;
  password: string;
  confirmation: string;
};

export type SignInValues = {
  email: string;
  password: string;
};

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function validateSignUp(values: SignUpValues): FormErrors<SignUpValues> {
  const errors: FormErrors<SignUpValues> = {};
  if (!values.name.trim()) {
    errors.name = 'Indique ton nom.';
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Indique une adresse email valide.';
  }
  if (values.password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Au moins ${MIN_PASSWORD_LENGTH} caractères.`;
  }
  if (!values.confirmation) {
    errors.confirmation = 'Confirme ton mot de passe.';
  } else if (values.confirmation !== values.password) {
    errors.confirmation = 'Les mots de passe sont différents.';
  }
  return errors;
}

export function validateSignIn(values: SignInValues): FormErrors<SignInValues> {
  const errors: FormErrors<SignInValues> = {};
  if (!values.email.trim()) {
    errors.email = 'Indique ton email.';
  }
  if (!values.password) {
    errors.password = 'Indique ton mot de passe.';
  }
  return errors;
}
