import type { Product } from './inventory-page';

export function verifyProducts(products: Product[]) {
  cy.get('[data-test="inventory-item"]').should('have.length', products.length);
  products.forEach(product => {
    const exactName = new RegExp(`^${Cypress._.escapeRegExp(product.name)}$`);
    cy.contains('[data-test="inventory-item-name"]', exactName)
      .closest('[data-test="inventory-item"]')
      .within(() => {
        cy.get('[data-test="inventory-item-name"]').should('have.text', product.name);
        cy.get('[data-test="inventory-item-price"]').should('have.text', product.price);
        cy.get('[data-test="item-quantity"]').should('have.text', '1');
      });
  });
}

export class CartPage {
  verifyContents(products: Product[]) {
    cy.get('[data-test="title"]').should('have.text', 'Your Cart');
    verifyProducts(products);
  }

  checkout() {
    cy.get('[data-test="checkout"]').click();
    return cy.location('pathname').should('equal', '/checkout-step-one.html');
  }
}
