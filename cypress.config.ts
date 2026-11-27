import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'https://example.cypress.io',
    supportFile: false,
    specPattern: 'cypress/e2e/**/*.cy.ts',
  },
});
