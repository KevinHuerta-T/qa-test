import { verifyProducts } from './cart-page';
import type { Product } from './inventory-page';

export class CheckoutPage {
  fillCustomer(firstName: string, lastName: string, postalCode: string) {
    cy.get('[data-test="firstName"]').clear().type(firstName);
    cy.get('[data-test="lastName"]').clear().type(lastName);
    return cy.get('[data-test="postalCode"]').clear().type(postalCode);
  }

  continue() {
    cy.get('[data-test="continue"]').click();
    return cy.location('pathname').should('equal', '/checkout-step-two.html');
  }

  verifyOverview(products: Product[]) {
    cy.get('[data-test="title"]').should('have.text', 'Checkout: Overview');
    verifyProducts(products);
    const cents = products.reduce((total, product) =>
      total + Math.round(Number(product.price.replace('$', '')) * 100), 0);
    return cy.get('[data-test="subtotal-label"]')
      .should('have.text', `Item total: $${(cents / 100).toFixed(2)}`);
  }

  finish() {
    cy.get('[data-test="finish"]').click();
    cy.location('pathname').should('equal', '/checkout-complete.html');
    cy.get('[data-test="complete-header"]').should('have.text', 'Thank you for your order!');
    return cy.get('[data-test="shopping-cart-badge"]').should('not.exist');
  }
}
