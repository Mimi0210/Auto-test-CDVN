describe('Studybooks - Check Server Is Live', () => {
  it('Studybooks Main Web (studybooks.vn)', () => {
    cy.request({
      url: 'https://studybooks.vn',
      timeout: 30000,
    }).then((res) => {
      expect(res.status).to.eq(200);
    });

    cy.visit('https://studybooks.vn');
    cy.get('body').should('be.visible').and('not.be.empty');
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
