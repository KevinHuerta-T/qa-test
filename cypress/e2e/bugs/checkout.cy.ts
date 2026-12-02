import { LoginPage } from '../../pages/login-page';
import { InventoryPage } from '../../pages/inventory-page';
import { CartPage } from '../../pages/cart-page';
import { CheckoutPage } from '../../pages/checkout-page';

describe('BUG-001 diagnostic: passing means the defect is reproduced', () => {
  it('confirms problem_user cannot retain a last name or continue checkout', () => {
    new LoginPage().login('problem_user');
    cy.get('[data-test="inventory-item"]').first().within(() => {
      cy.contains('button', /^Add to cart$/).click();
      cy.contains('button', /^Remove$/).should('be.visible');
    });
    new InventoryPage().openCart();
    new CartPage().checkout();
    new CheckoutPage().fillCustomer('Alex', 'Rivera', '01000');
    cy.get('[data-test="lastName"]').should('have.value', '');
    cy.get('[data-test="firstName"]').should('not.have.value', 'Alex');
    cy.get('[data-test="postalCode"]').should('have.value', '01000');
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="error"]').should('have.text', 'Error: Last Name is required');
    cy.location('pathname').should('equal', '/checkout-step-one.html');
    cy.screenshot('BUG-001-problem-user-checkout', { capture: 'viewport' });
  });
});
