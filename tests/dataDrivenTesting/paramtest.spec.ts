import {test, expect} from '@playwright/test'

const logintestdata:string[][]= [
["laura.taylor1234@example.com","test123","valid"],
["invaliduser@example.com","test321","invalid"],
["validuser@example.com","testxyz","invalid"],
["","","invalid"]
];

for(const [email,password,validity] of logintestdata){

    test.describe('login data driven test',async()=>{

     test(`login test for ${email} and ${password}`,async({page})=>{

    await page.goto("https://demowebshop.tricentis.com/login")

    //filling login form
    await page.locator('//input[@id="Email"]').fill(email)
    await page.locator('//input[@id="Password"]').fill(password)
    await page.locator('//input[@value="Log in"]').click()

    if(validity.toLocaleLowerCase()=='valid'){
        
        //assert logout is visible - indicates successful login
        const logoutlink = page.locator('a[href="/logout"]')
        await expect(logoutlink).toBeVisible({timeout:5000})
    }
    else{
        const errortext = page.locator('.validation-summary-errors');
        await expect(errortext).toBeVisible({timeout:5000})
        await expect(page).toHaveURL("https://demowebshop.tricentis.com/login")
     }
   })  
 })
}
