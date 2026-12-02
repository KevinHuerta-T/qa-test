export interface Product { name: string; price: string }

export class InventoryPage {
  addTwoDistinctProducts(): Cypress.Chainable<Product[]> {
    return cy.get('[data-test="inventory-item"]')
      .should('have.length.at.least', 2)
      .then($cards => {
        const selected: Array<Product & { index: number }> = [];
        $cards.each((index, element) => {
          if (selected.length === 2) return false;
          const card = Cypress.$(element);
          const name = card.find('[data-test="inventory-item-name"]').text().trim();
          const price = card.find('[data-test="inventory-item-price"]').text().trim();
          if (!selected.some(product => product.name === name)) {
            selected.push({ index, name, price });
          }
        });
        expect(selected).to.have.length(2);
        selected.forEach(product => {
          cy.get('[data-test="inventory-item"]').eq(product.index).within(() => {
            cy.contains('button', /^Add to cart$/).click();
            cy.contains('button', /^Remove$/).should('be.visible');
          });
        });
        return cy.get('[data-test="shopping-cart-badge"]')
          .should('have.text', '2')
          .then(() => selected.map(({ name, price }) => ({ name, price })));
      });
  }

  openCart() {
    cy.get('[data-test="shopping-cart-link"]').click();
    return cy.location('pathname').should('equal', '/cart.html');
  }
}
