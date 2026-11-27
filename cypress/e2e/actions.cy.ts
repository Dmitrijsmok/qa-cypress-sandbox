describe('Cypress demo site: Actions page', () => {
  it('the page opens with the heading Actions', () => {
    cy.visit('/commands/actions');
    cy.contains('h1', 'Actions');
  });

  it('typing an email shows the same text in the field', () => {
    cy.visit('/commands/actions');
    cy.get('.action-email').type('test@example.com').should('have.value', 'test@example.com');
  });

  it('clearing the field leaves it empty', () => {
    cy.visit('/commands/actions');
    cy.get('.action-email').type('test@example.com').clear().should('have.value', '');
  });
});
