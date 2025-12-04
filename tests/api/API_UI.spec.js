const { test, expect, request } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage.js');
const { Products } = require('../../pages/Products.js');
const { PlaceOrderPage } = require('../../pages/PlaceOrderPage.js');
const { OrderPlacedPage } = require('../../pages/OrderPlacedPage.js');
const { OrderHistoryPage } = require('../../pages/OrderHistoryPage.js');
const data = JSON.parse(JSON.stringify(require('../../data/users.json')));
for(const data1 of data)
{

test(`Ecommerce API_UI ${data1.ProductName}`, async ({ page }) => {
  //const productName = "ZARA COAT 3";

  // Login
//   const loginPage = new LoginPage(page);
//   await loginPage.goto();
//   await loginPage.login(data1.username, data1.password);
 // await page.pause();
 const apiContext = await request.newContext();
    const loginResponse = await apiContext.post(
      "https://rahulshettyacademy.com/api/ecom/auth/login",
      {
        data: { userEmail: data1.username, userPassword: data1.password }
      }
    );

    expect(loginResponse.ok()).toBeTruthy();

    const responseJSON = await loginResponse.json();
    const token = responseJSON.token;

    // Inject token before going to the site
    await page.addInitScript(token => {
      window.localStorage.setItem('token', token);
    }, token);

    await page.goto("https://rahulshettyacademy.com/client");
  // Add product to cart
  const productsPage = new Products(page);
  await productsPage.addProductToCart(data1.ProductName);
  //await page.waitForTimeout(5000);
  await productsPage.goToCart();
  expect(await productsPage.isProductVisible(data1.ProductName)).toBeTruthy();
  await productsPage.checkout();

  // Place order
  const placeOrderPage = new PlaceOrderPage(page);
  await placeOrderPage.selectCountry('India');
  await placeOrderPage.placeOrder();

  // Order placed confirmation
  const orderPlacedPage = new OrderPlacedPage(page);
  expect(await orderPlacedPage.getOrderConfirmationText()).toContain('Thankyou for the order');
  const orderID = await orderPlacedPage.getOrderId();

  // Order history validation
  const orderHistoryPage = new OrderHistoryPage(page);
  await orderHistoryPage.goToOrderHistory();
  await orderHistoryPage.viewOrderById(orderID);
  const foundOrderId = await orderHistoryPage.getOrderIdText(orderID);
  expect(foundOrderId.replace(/[^a-zA-Z0-9]/g, ''))
    .toBe(orderID.replace(/[^a-zA-Z0-9]/g, ''));

})
};
