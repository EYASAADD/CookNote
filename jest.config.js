module.exports = {
  preset: '@react-native/jest-preset',
  setupFiles: ['<rootDir>/jest.setup.js'],
  // Ne parcourt que notre code, pas les dossiers de build natifs.
  roots: ['<rootDir>/__mocks__', '<rootDir>/__tests__', '<rootDir>/src'],
  // Jest ne lit pas les fichiers .mjs : on utilise la version CommonJS.
  moduleNameMapper: {
    '^lucide-react-native$':
      '<rootDir>/node_modules/lucide-react-native/dist/cjs/lucide-react-native.js',
  },
  transformIgnorePatterns: [
    'node_modules/(?!((@react-native|react-native|@react-navigation|nitro-core)([-/].*)?|@react-native-community/.*)/)',
  ],
};
