import {test,expect} from '@playwright/test';

test('place order', async({page})=>
{
  const text = page.locator('type=text');
  
  await page.getByPlaceholder('Select Country').pressSequentially('ind');
  const dropdown = page.locator('.ta-results');
  await dropdown.waitFor();
  const optionsCount = await dropdown.locator('button').count();
  for(let i=0;i<optionsCount;i++)
  {
    const text = await dropdown.locator('button').nth(i).textContent();
    if(text==='India')
    {
        await dropdown.locator('button').nth(i).click();
    }
  }
    await page.locator('.action__submit').click();

})