const { request } = require('@playwright/test');
require("dotenv").config();

module.exports = async () => {
  const apiContext = await request.newContext();

  const response = await apiContext.post(
    "https://rahulshettyacademy.com/api/ecom/auth/login",
    {
      data: {
        userEmail: process.env.USER_EMAIL,
        userPassword: process.env.USER_PASSWORD
      }
    }
  );

  const token = (await response.json()).token;
  process.env.AUTH_TOKEN = token;
};
