export class LoginPage {
  login(username: string, password = 'secret_sauce') {
    cy.visit('/');
    cy.get('[data-test="username"]').type(username);
    cy.get('[data-test="password"]').type(password, { log: false });
    cy.get('[data-test="login-button"]').click();
    cy.location('pathname').should('equal', '/inventory.html');
    return cy.get('[data-test="title"]').should('have.text', 'Products');
  }
}
