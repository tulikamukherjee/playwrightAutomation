import { test, expect } from "@playwright/test";

const searchItems :string[] =['laptop','Gift card','smartphone'];

//using for-of loop
/*for(const items of searchItems)
{
test(`search test for ${items}`,async({page})=>
{
    await page.goto('https://demowebshop.tricentis.com/')
    await page.locator("//input[@id = 'small-searchterms']").fill(items)
    await page.locator("//input[@value='Search']").click();
    await expect.soft(page.locator('h2 a').nth(0)).toContainText(items,{ ignoreCase: true})  
})
}
*/

//using foreach function
/*searchItems.forEach((item)=>{
   test(`search test for ${item}`,async({page})=>
{
    await page.goto('https://demowebshop.tricentis.com/')
    await page.locator("//input[@id = 'small-searchterms']").fill(item)
    await page.locator("//input[@value='Search']").click();
    await expect.soft(page.locator('h2 a').nth(0)).toContainText(item,{ ignoreCase: true})  
})
})
*/

//describe
test.describe("Searching items",async()=>{
    searchItems.forEach((item)=>{
   test(`search test for ${item}`,async({page})=>
{
    await page.goto('https://demowebshop.tricentis.com/')
    await page.locator("//input[@id = 'small-searchterms']").fill(item)
    await page.locator("//input[@value='Search']").click();
    await expect.soft(page.locator('h2 a').nth(0)).toContainText(item,{ ignoreCase: true})  
});
})
})