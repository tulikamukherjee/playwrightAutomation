/* pre-requisite
 install csv-parse module to read CSV files:
 npm install csv-parse
*/

import {test, expect} from '@playwright/test';
import * as fs from 'fs';
import {parse} from 'csv-parse/sync'

//reading data from csv file
const csvPath = 'testdata/data.csv' 
const fileContent = fs.readFileSync(csvPath,'utf-8')

const records = parse(fileContent,{columns:true,skip_empty_lines:true})

for(const data of records) {

    test.describe('login data driven test',async()=>{

     test(`login test for ${data.email} and ${data.password}`,async({page})=>{

    await page.goto("https://demowebshop.tricentis.com/login")

    //filling login form
    await page.locator('//input[@id="Email"]').fill(data.email)
    await page.locator('//input[@id="Password"]').fill(data.password)
    await page.locator('//input[@value="Log in"]').click()

    if(data.validity.toLocaleLowerCase()=='valid'){
        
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
