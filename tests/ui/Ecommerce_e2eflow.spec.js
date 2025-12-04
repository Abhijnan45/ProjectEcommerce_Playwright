import { test, expect } from "../../fixtures/pom-fixture";
import { LoginPage } from "../../pages/LoginPage";
const config = require('../../config/testConfig');
const dataSet = require("../../data/users.json");

//for (const data of dataSet) {

test(`E2E Order Flow @smoke → ${config.ProductName}`, async ({
  page,
  loginPage,
  productsPage,
  placeOrderPage,
  orderPlacedPage,
  orderHistoryPage
}) => {

  await test.step(`Login as user: ${config.username}`, async () => {
    await loginPage.goto();
    await loginPage.login(config.username, config.password);
  });

  await test.step(`Add product: ${config.ProductName}`, async () => {
    await productsPage.addProductToCart(config.ProductName);
    await productsPage.goToCart();
    expect(await productsPage.isProductVisible(config.ProductName)).toBeTruthy();
  });

  await test.step(`Checkout order`, async () => {
    await productsPage.checkout();
  });

  await test.step(`Select country & place order`, async () => {
    await placeOrderPage.selectCountry("India");
    await placeOrderPage.placeOrder();
  });

  let orderID;
  await test.step(`Validate order success message`, async () => {
    expect(await orderPlacedPage.getOrderConfirmationText())
      .toContain("Thankyou for the order");
    orderID = await orderPlacedPage.getOrderId();
  });

  await test.step(`Verify order history for Order ID: ${orderID}`, async () => {
    await orderHistoryPage.goToOrderHistory();
    await orderHistoryPage.viewOrderById(orderID);
    const foundID = await orderHistoryPage.getOrderIdText(orderID);

    expect(foundID.replace(/[^a-zA-Z0-9]/g, ""))
      .toBe(orderID.replace(/[^a-zA-Z0-9]/g, ""));
  });

});

