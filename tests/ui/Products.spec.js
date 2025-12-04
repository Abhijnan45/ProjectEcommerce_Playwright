import {test ,expect} from '@playwright/test';

test('Add product to cart', async ({page})=>{

    const cart = page.locator('.card-body');

    for(let i=0; i<await cart.count(); i++){
        if(
            await cart.nth(i).locator('b').textContent() === 'zara coat 3'
        )
        {
            await cart.nth(i).locator('text= Add To Cart').click();
        }

    }
    await page.locator('[routerlink="/dashboard/cart"]').click();

    const bool = await page.locator('h3:has-text("zara coat 3")').isVisible();
    expect(bool).toBeTruthy();

    await page.locator('text=Checkout').click();
})