describe('Houselink - Check Server Is Live', () => {
  it('Houselink Landing Page (houselink.com.vn)', () => {
    cy.request({
      url: 'https://houselink.com.vn',
      timeout: 30000,
    }).then((res) => {
      expect(res.status).to.eq(200);
    });

    cy.visit('https://houselink.com.vn');
    cy.get('body').should('be.visible').and('not.be.empty');
    cy.contains('Platform for the ecosystem', { timeout: 30000 }).should('be.visible');
  });

  it('Houselink Dashboard App (dashboard.houselink.com.vn)', () => {
    cy.visit('https://dashboard.houselink.com.vn/');

    cy.get('input[type="email"], input[placeholder="email@company.com"]')
      .first()
      .should('be.visible')
      .clear()
      .type('minhminhvn0210@gmail.com');

    cy.get('input[type="password"]')
      .first()
      .should('be.visible')
      .clear()
      .type('Minh@1234', { log: false });

    cy.get('button[type="submit"]').should('be.visible').click();

    cy.get('input[placeholder="000000"]', { timeout: 30000 }).should('be.visible');
    cy.contains(/Two-factor authentication|Xác thực hai yếu tố|2FA/i).should('be.visible');
  });
});

Cypress.on('uncaught:exception', () => false);
