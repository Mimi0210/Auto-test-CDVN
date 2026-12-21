describe('Studybooks - Check Server Is Live', () => {
  it('Studybooks (studybooks.vn) - Login', () => {
    cy.visit('https://studybooks.vn/login');
    cy.contains('Đăng nhập với email', { timeout: 30000 }).should('be.visible').click();

    cy.get('input[placeholder="Email"]', { timeout: 30000 })
      .should('be.visible').clear().type('admin@quizza.app');

    cy.get('input[type="password"]').should('be.visible').clear().type('study099@?{enter}', { log: false });

    cy.contains('div:visible', /^Đăng nhập$/).last().click();

    cy.url({ timeout: 30000 }).should('not.include', '/login');

    cy.contains('Sách đã mua', { timeout: 30000 }).should('be.visible');
  });

  it('Studybooks Video Server (video.studybooks.vn)', () => {
    cy.request({
      url: 'https://video.studybooks.vn',
      timeout: 30000,
    }).then((res) => {
      expect(res.status).to.eq(200);
    });
  });

  it('Studybooks GetApp (getapp.studybooks.vn)', () => {
    cy.request({
      url: 'https://getapp.studybooks.vn',
      timeout: 30000,
    }).then((res) => {
      expect(res.status).to.eq(200);
    });
  });
});

Cypress.on('uncaught:exception', () => false);
