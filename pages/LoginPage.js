const config = require('../config/testConfig');
console.log("Loaded Config ===>", config);
class LoginPage{

constructor(page)
{
    this.page=page;
    this.text=page.locator('text=Rahul Shetty Academy');
    this.username = page.locator('#userEmail');
    this.password = page.locator('#userPassword');
    this.btn= page.locator('#login');
}
async goto() {
    
    await this.page.goto(`${config.baseURL}/#/auth/login`);
}

async login(username,password)
{
  

    await this.username.fill(username);
    await this.password.fill(password);
    await this.btn.click();

}


}

module.exports={LoginPage};