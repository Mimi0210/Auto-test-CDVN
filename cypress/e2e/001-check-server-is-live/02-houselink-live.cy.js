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
  });

  it('Houselink Web App (app.houselink.com.vn)', () => {
    cy.request({
      url: 'https://app.houselink.com.vn',
      timeout: 30000,
    }).then((res) => {
      expect(res.status).to.eq(200);
    });

    cy.visit('https://app.houselink.com.vn');
    cy.get('body').should('be.visible').and('not.be.empty');
  });
});

Cypress.on('uncaught:exception', () => false);
