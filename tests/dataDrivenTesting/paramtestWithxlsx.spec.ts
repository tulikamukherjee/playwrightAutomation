/* pre-requisite
 install the xlsx library
 npm install xlsx
*/

import {test, expect} from '@playwright/test';
import * as fs from 'fs';
import * as XLSX from 'xlsx';

//reading data from xlsx file
const excelPath = "testdata/xlsxData.xlsx";
const workbook = XLSX.readFile(excelPath)
const sheetnames = workbook.SheetNames[0]
const worksheet = workbook.Sheets[sheetnames]

//convert sheet into json
const loginData = XLSX.utils.sheet_to_json(worksheet,{defval:''});
console.log(loginData)
for(const {email, password, validity} of loginData) {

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
