describe('AZ Việt Nam - Check Server Is Live', () => {
  it('AZ Việt Nam Ebook (ebook.azvietnam.vn) - Login', () => {
    cy.visit('https://ebook.azvietnam.vn/login');
    cy.contains('Đăng nhập với email', { timeout: 30000 }).should('be.visible').click();

    cy.get('input[placeholder="Email"]', { timeout: 30000 })
      .should('be.visible')
      .clear()
      .type('admin@quizza.app');

    cy.get('input[type="password"]')
      .should('be.visible')
      .clear()
      .type('study099@?{enter}', { log: false });

    cy.contains('div:visible', /^Đăng nhập$/).last().click();

    cy.url({ timeout: 30000 }).should('not.include', '/login');

    cy.contains('Sách đã mua', { timeout: 30000 }).should('be.visible');
  });
});

Cypress.on('uncaught:exception', () => false);
