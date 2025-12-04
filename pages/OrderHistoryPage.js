class OrderHistoryPage {
  constructor(page) {
    this.page = page;

    // FIXED – correct button targeting
    this.ordersLink = page.getByRole('button', { name: /orders/i });
    this.rows = page.locator('tbody tr');
    this.colText = page.locator('.col-text');
  }

  async goToOrderHistory() {
    await Promise.all([
      this.ordersLink.click(),
      this.page.waitForLoadState('networkidle')
    ]);

    await this.page.waitForSelector('tbody tr', { timeout: 10000 });
  }

  async viewOrderById(orderID) {
    const rowCount = await this.rows.count();

   for (let i = 0; i < rowCount; i++) {
        const orderIDlocator = await this.rows.nth(i).locator('th').textContent();
        if (orderIDlocator && orderID.includes(orderIDlocator.trim())) {
          await this.rows.nth(i).getByText('View').click();
          //await row.filter({ hasText: orderID }).getByText('View').click();
          break;
        }
      }
  }


  async getOrderIdText(orderID) {
    return await this.page.locator('.col-text').textContent();
  }
}

module.exports = { OrderHistoryPage };
