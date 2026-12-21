import {test, expect} from '@playwright/test';

test('Xpath demo with playwright',async({page})=>{
await page.goto('https://demowebshop.tricentis.com/')
//1. Absolute xpath
const logo = page.locator("//html/body/div[4]/div[1]/div[4]/div[3]/div/div/div[3]/div[2]/div/div[1]/a/img")
await expect(logo).toBeVisible();

//2.Relative xpath (Partial xpath)
const relativeXpathOfLogo = page.locator("//img[@alt='Picture of $25 Virtual Gift Card']")
await expect(relativeXpathOfLogo).toBeVisible();

//3. xpath with contains
const containsXpathOfLogo = page.locator("//img[contains(@alt,' Virtual Gift Card')]")
await expect(containsXpathOfLogo).toBeVisible();

let products = page.locator("//a[contains(@href,'computer')]")
let productCounts = await products.count();
console.log("Number of products: ",productCounts)
expect(productCounts).toBeGreaterThan(0);
console.log(await products.nth(1).textContent())
console.log(await products.allTextContents())
await products.nth(5).click()
await page.goBack()
//4. Xpath with starts-with()

let buildProducts = page.locator("//a[starts-with(@href,'/build')]")
const buildcounts = await buildProducts.count()
console.log("BuildProduct counts: ",buildcounts)

//5.xpath with text()

let registerLink = page.locator("//a[text()='Register']")
expect(registerLink).toBeVisible()

//6. xpath with last()
const lastvalue = await page.locator("//div[@class='column information']//li[last()]").textContent()
console.log(lastvalue)

//7. position()
const nthvalue = await page.locator("//div[@class='column information']//li[position()=3]").textContent()
console.log(nthvalue)
})


