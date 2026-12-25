export interface User {
  id: string;
  name: string;
  email: string;
}

/** Compte enregistré sur le téléphone. Le mot de passe n'y figure jamais. */
export interface Account extends User {
  passwordHash: string;
  passwordSalt: string;
}

export type SignUpInput = Omit<User, 'id'> & { password: string };

export type SignInInput = Omit<SignUpInput, 'name'>;
