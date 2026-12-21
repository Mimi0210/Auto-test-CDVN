Cypress.Commands.add('findInput', (placeholder) => {
  return cy.get(`input[placeholder="${placeholder}"]`);
});

Cypress.Commands.add('findButton', (text, selector) => {
  if (selector) return cy.get(selector);
  return cy.contains('button', text);
});
