import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { Products } from '../pages/Products';
import { PlaceOrderPage } from '../pages/PlaceOrderPage';
import { OrderPlacedPage } from '../pages/OrderPlacedPage';
import { OrderHistoryPage } from '../pages/OrderHistoryPage';

// Extend playwright test with fixturestype MyFixtures = {
type MyFixtures = {
  loginPage: LoginPage;
  productsPage: Products;
  placeOrderPage: PlaceOrderPage;
  orderPlacedPage: OrderPlacedPage;
  orderHistoryPage: OrderHistoryPage;
};

export const test = base.extend<MyFixtures>({

    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    productsPage: async ({ page }, use) => {
        await use(new Products(page));
    },

    placeOrderPage: async ({ page }, use) => {
        await use(new PlaceOrderPage(page));
    },

    orderPlacedPage: async ({ page }, use) => {
        await use(new OrderPlacedPage(page));
    },

    orderHistoryPage: async ({ page }, use) => {
        await use(new OrderHistoryPage(page));
    }
});

export const expect = base.expect;
