class Products {
    constructor(page) {
        this.page = page;
        this.cartItems = page.locator('.card-body');
        this.cartButton = page.locator('[routerlink="/dashboard/cart"]');
        this.checkoutButton = page.locator('text=Checkout');
    }

    async waitForProducts() {
        // Ensure product grid loads completely
        await this.page.waitForSelector('.card-body >> nth=0');
    }

    async addProductToCart(productName) {
        await this.waitForProducts();   // 👈 IMPORTANT FIX

        const count = await this.cartItems.count();

        for (let i = 0; i < count; i++) {
            const name = (
                await this.cartItems.nth(i).locator('b').textContent()
            ).trim().toLowerCase();

            if (name === productName.trim().toLowerCase()) {
                const button = this.cartItems
                    .nth(i)
                    .locator('button:has-text("Add To Cart")');

                await button.waitFor({ state: 'visible' }); // 👈 FIX
                await button.click();

                break;
            }
        }
    }

    async goToCart() {
        await this.cartButton.click();
        await this.page.waitForURL('**/dashboard/cart'); // 👈 BETTER than selector wait
        await this.page.waitForSelector('.cartSection h3'); 
    }

    async isProductVisible(productName) {
        const items = await this.page.locator('.cartSection h3').allTextContents();
        return items.some(
            item => item.trim().toLowerCase() === productName.trim().toLowerCase()
        );
    }

    async checkout() {
        await this.checkoutButton.click();
    }
}

module.exports = { Products };
