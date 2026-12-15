/*
  locators
*/
import {test,expect} from '@playwright/test'
import type{Locator} from '@playwright/test'

    test("Playwright locators",async ({page})=>{

        // getbyRole() => find by semantic role and accessible name

       await page.goto("https://sdetqa.vercel.app/pw-locators-demo-app.html")
       const projectLink:Locator =  page.getByRole('link',{name:'Projects'})
       await expect(projectLink).toBeVisible();

       const signInButton = page.getByRole('button',{name:'Sign In'})
       await expect(signInButton).toBeVisible()
       await signInButton.click()

       // getByText()=> Match visible text content on page

       await expect(page.getByText('Welcome, John! 👋')).toBeVisible();

       //getByLabel()=> Locate a form field using its label text
       // when to use: Ideally for form fields with visible labels

       const emailField = page.getByLabel('Email Address')
       await expect(emailField).toBeVisible()
       await emailField.fill("tester@gamil.com")

       //getByPlaceHolder()
       const searchTextField = page.getByPlaceholder('Search tests...')
       await expect(searchTextField).toBeVisible()
       await searchTextField.fill('Login')

       //getByAltText() => 
       const searchImage = page.getByAltText('Playwright logo');
       await expect(searchImage).toBeVisible()

       //getbyTitle()=>
        const totalRuns = page.getByTitle('Total test runs')
        await expect(totalRuns).toBeVisible
        await expect(totalRuns).toHaveText('4,821Total Runs')
        await expect(totalRuns).toContainText('4,821')

        //getbyTestId():
        //when to use: when text or role based locators are unsatble or not suitable
        //you can configure test id in test config file or by calling selectors.setTestIdAttribute()
        const proPlanButton = page.getByTestId('add-to-cart-pro')
        await expect(proPlanButton).toBeVisible()
        await proPlanButton.click()

        const searchButton = page.getByTestId('search-button')
        await expect(searchButton).toBeVisible()
        await searchButton.click()
    })
