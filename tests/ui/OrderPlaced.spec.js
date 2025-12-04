import {test,expect} from '@playwright/test';

test('Order placed successfully', async({page})=>
{
    const orderConfirmation = page.locator('.hero-primary');
    await expect(orderConfirmation).toHaveText(' Thankyou for the order. ');

    const orderId = page.locator('.em-spacer-1 .ng-star-inserted');
    console.log(orderId);

})