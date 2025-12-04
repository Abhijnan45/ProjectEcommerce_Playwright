const { test, expect } = require('@playwright/test');
const {LoginPage} = require('../../pages/LoginPage.js');


test('Login',async ({page})=>
{
  const loginpage = new LoginPage(page);
  await loginpage.goto();
  await loginpage.login('blackui@gmail.com','Black@123');

});