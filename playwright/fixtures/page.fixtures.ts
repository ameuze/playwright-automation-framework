import { test as base } from '@playwright/test';

import { LoginPage } from '@/playwright/pages/login';
import { ProductsPage } from '@pages/products';
import { CheckoutPage } from '@/playwright/pages/checkout';
import { HeaderPage } from '@pages/header';
import { OrdersPage } from '@pages/orders';

// Declare page fixtures
type PageFixtures = {
  loginPage: LoginPage;
  productsPage: ProductsPage;
  checkoutPage: CheckoutPage;
  headerPage: HeaderPage;
  ordersPage: OrdersPage;
};

export const pageFixtures = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => {
    await page.goto('/login');
    await use(new LoginPage(page));
  },
  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  headerPage: async ({ page }, use) => {
    await use(new HeaderPage(page));
  },
  ordersPage: async ({ page }, use) => {
    await use(new OrdersPage(page));
  },
});