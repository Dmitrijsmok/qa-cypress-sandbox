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

  it('a disabled checkbox cannot be checked', () => {
    cy.visit('/commands/actions');
    cy.get('input[type="checkbox"][disabled]:not(:checked)')
      .should('be.disabled')
      // click({ force: true }) skips the disabled check and toggles the box; the browser's own click() does not.
      .then(($checkbox) => $checkbox[0].click())
      .should('not.be.checked');
  });
});
