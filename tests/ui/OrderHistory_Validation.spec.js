import {test , expect} from '@playwright/test';
test('order hisrory',async ({page})=>

{
    await page.locator('[routerlink="/dashboard/myorders"]').click();
     const row=page.locator('tbody tr');
   const rowtable=page.locator('tbody');
   const col=page.locator('.col-text');

   for(let i=0;i< await col.count();i++)
   {
    if(row.nth(i).locator('th').textContent === orderID)

        {
          await row.nth(i).getByText('View').click();
        }
   }

const id =page.locator('.col-text').textContent();
expect(id===orderID).toBeTruthy();
}
)