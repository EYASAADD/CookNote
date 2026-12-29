export const errorCodes = { OPERATION_CANCELED: 'OPERATION_CANCELED' };
export const isErrorWithCode = (error: unknown) =>
  error instanceof Error && 'code' in error;
export const saveDocuments = jest.fn(async () => [
  { uri: 'content://saved', name: 'cooknote-recettes.json', error: null },
]);
export const pick = jest.fn(async () => [{ uri: 'content://picked' }]);
export const keepLocalCopy = jest.fn(async () => [
  { status: 'success', localUri: 'file:///cache/mon%20dossier/import.json' },
]);
