module.exports = {
  e2e: {
    specPattern: 'e2e/fanatics/**/*.cy.{js,jsx,ts,tsx}',
    supportFile: 'cypress/support/e2e.js',
    fixturesFolder: 'cypress/fixtures',
    excludeSpecPattern: [
      'e2e/1-getting-started/**',
      'e2e/2-advanced-examples/**'
    ],
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
};
