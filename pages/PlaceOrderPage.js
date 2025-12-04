class PlaceOrderPage {
  constructor(page) {
    this.page = page;
    this.countryInput = page.getByPlaceholder('Select Country');
    this.dropdown = page.locator('.ta-results');
    this.submitButton = page.locator('.action__submit');
  }

  async selectCountry(country) {
    await this.countryInput.pressSequentially(country);
    await this.dropdown.waitFor();
    await this.page.waitForSelector('.ta-results button'); // Ensure options are loaded
    const optionsCount = await this.dropdown.locator('button').count();
    for (let i = 0; i < optionsCount; i++) {
      const text = (await this.dropdown.locator('button').nth(i).textContent()).trim().toLowerCase();
      console.log('Dropdown option:', text);
      if (text === country.trim().toLowerCase()) {
        await this.dropdown.locator('button').nth(i).click();
        break;
      }
    }
  }

  async placeOrder() {
    await this.submitButton.click();
  }
}

module.exports = { PlaceOrderPage };
