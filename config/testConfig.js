require('dotenv').config({ path: `./Env-files/.env.${process.env.ENV_NAME || 'qa'}` });
module.exports = {
  baseURL: process.env.BASE_URL,
  username: process.env.USER_EMAIL,
  password: process.env.USER_PASSWORD,
  ProductName: process.env.USER_PRODUCTNAME

};