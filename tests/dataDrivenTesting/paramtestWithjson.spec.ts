import {test, expect} from '@playwright/test';
import * as fs from 'fs';

//reading data from json file
const jsonpath = "testdata/testdata.json";
const logindata:any=JSON.parse(fs.readFileSync(jsonpath,'utf-8'));


for(const {email,password,validity} of logindata) {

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
