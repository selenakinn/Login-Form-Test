describe('Login Form Testleri', () => {
  it('should allow a user to login', () => {
    //Arrange
    cy.visit('http://localhost:5173');
    //Act
    cy.get('[data-cy="form-email"]').type("emre@wit.com.tr");
    cy.get('[data-cy="form-password"]').type("12345678A");
    cy.get('button[data-cy="form-submit"]').click();
    //Assert
    cy.contains('Form başarı ile gönderildi').should('be.visible');
});
});
