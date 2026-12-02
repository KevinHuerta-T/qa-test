import { LoginPage } from '../../pages/login-page';
import { InventoryPage } from '../../pages/inventory-page';
import { CartPage } from '../../pages/cart-page';
import { CheckoutPage } from '../../pages/checkout-page';

describe('SauceDemo purchase', () => {
  it('purchases exactly two distinct products as standard_user', () => {
    const inventory = new InventoryPage();
    const cart = new CartPage();
    const checkout = new CheckoutPage();
    new LoginPage().login('standard_user');
    inventory.addTwoDistinctProducts().then(products => {
      inventory.openCart();
      cart.verifyContents(products);
      cart.checkout();
      checkout.fillCustomer('Alex', 'Rivera', '01000');
      checkout.continue();
      checkout.verifyOverview(products);
      checkout.finish();
      cy.screenshot('successful-purchase', { capture: 'viewport' });
    });
  });
});
