class OrderPlacedPage {
  constructor(page) {
    this.page = page;
    this.orderConfirmation = page.locator('.hero-primary');
    this.orderId = page.locator('.em-spacer-1 .ng-star-inserted');
  }

  async getOrderConfirmationText() {
    return await this.orderConfirmation.textContent();
  }

  async getOrderId() {
    return await this.orderId.textContent();
  }
}

module.exports = { OrderPlacedPage };
