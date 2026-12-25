import { validateSignIn, validateSignUp } from '@/utils/validators';

const valid = {
  name: 'Lina',
  email: 'lina@example.com',
  password: 'motdepasse',
  confirmation: 'motdepasse',
};

describe('validateSignUp', () => {
  it('accepte un formulaire correct', () => {
    expect(validateSignUp(valid)).toEqual({});
  });

  it.each([
    ['name', { name: '   ' }],
    ['email', { email: 'lina@example' }],
    ['password', { password: 'court', confirmation: 'court' }],
    ['confirmation', { confirmation: 'autrechose' }],
  ])('signale uniquement le champ %s', (field, change) => {
    expect(Object.keys(validateSignUp({ ...valid, ...change }))).toEqual([
      field,
    ]);
  });
});

test('validateSignIn exige les deux champs', () => {
  expect(Object.keys(validateSignIn({ email: '', password: '' }))).toEqual([
    'email',
    'password',
  ]);
});
