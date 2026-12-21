/*
open shadow dom : accessible,inspectable, playwright can access directly
closed shadow dom : Hidden, browser block access, playwright/selenium cant access

*/
import {test,expect} from '@playwright/test';

test('Shadow root elements',async({page})=>{
    await page.goto("https://sdetqa.vercel.app/autoplay")

    //heading
    const shadowrootHeading = page.locator('h3',{hasText : 'Shadow DOM'});
    await shadowrootHeading.scrollIntoViewIfNeeded();
    await expect(shadowrootHeading).toBeVisible();
    console.log(await shadowrootHeading.textContent())
    
    const shadowHost = page.locator('#shadow_host')
    await expect(shadowHost).toBeVisible()

    //text values
    await expect(shadowHost.getByText('Mobiles')).toBeVisible()
    await expect(shadowHost.getByText('Laptops')).toBeVisible()

    //checkbox, textinput and fileinput
    const textInput = shadowHost.locator('input[type="text"]')
    const checkbox = shadowHost.locator('input[type="checkbox"]')
    const fileinput = shadowHost.locator('input[type="file"]')

    await textInput.fill("Welcome")
    await expect(textInput).toHaveValue('Welcome')

    await checkbox.check()
    await expect(checkbox).toBeChecked()

    await fileinput.setInputFiles('C:/Users/tulimukh/OneDrive - Capgemini/Desktop/PlaywrightDemo/uploads/testinguploads.txt')

    //youtube link
    const youtubeLink = page.getByRole('link',{name : 'Youtube'})
    await expect(youtubeLink).toBeVisible()
    await expect(youtubeLink).toHaveAttribute('href',"https://www.youtube.com/@sdetpavan/videos")

    //blog link
    const bloglink = page.getByRole('link',{name : 'Blog'})
    await expect(bloglink).toBeVisible()
    await expect(bloglink).toHaveAttribute('href',"https://www.pavantestingtools.com/")

});