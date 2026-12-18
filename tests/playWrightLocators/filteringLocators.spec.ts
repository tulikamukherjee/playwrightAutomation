/*Filter locators*/

//1. verify "add to cart" for product 2
import {test, expect} from '@playwright/test';
//hooks 
test.beforeEach(async({page})=>{
 await page.goto('https://sdetqa.vercel.app/filters_practice')
})

test(`1. Verify Add to cart for for Product2`,async({page})=>{
    //filter by using text
    const productButton = page.getByRole('listitem')
                              .filter({hasText:'Product 2'})
                              .getByRole('button',{name:'Add to cart'});
     await expect(productButton).toBeVisible();                         
     await productButton.click();  
})

test('2.Count items not having Out of Stck (in stock)', async({page})=>{
   /* const instockitems = page.getByRole('listitem')
                             .filter({hasText:'In stock'})*/
    const outofstockitems = page.locator(".card").nth(1)
                             .getByRole('listitem')
                             .filter({hasNotText:'Out of stock'}) 
   //verify counts
   await expect(outofstockitems).toHaveCount(3)                                                         
})
test('3.Count items in Stock', async({page})=>{
   /* const instockitems = page.getByRole('listitem')
                             .filter({hasText:'In stock'})*/
    const instockitems = page
                             .getByRole('listitem')
                             .filter({ hasText: /\bIn stock\b/i })
   //verify count
   await expect(instockitems).toHaveCount(3)                                                         
})

//getByTestId()
test('4.Verify elements using testID', async({page})=>{

    const apple = page.getByTestId('apple')
    const banana = page.getByTestId('banana')
    const orange = page.getByTestId('orange')
    
    //verify visiblity
    await expect(apple).toBeVisible()
    await expect(banana).toBeVisible()
    await expect(orange).toBeVisible()

    //verify text content
    await expect(apple).toContainText('apple')
    await expect(banana).toContainText('banana')
    await expect(orange).toContainText('orange')

})
//first(),last(),nth()
test('5.Verify elements with first(),last(),nth()', async({page})=>{
   const testIDelements = page.locator('[data-testid]');
   const firstElement = testIDelements.first();
   const lastElement = testIDelements.last();
   const forthElement = testIDelements.nth(3);
   console.log("Fruits : ",await firstElement.innerText(), await lastElement.innerText(), await forthElement.innerText());
});

//chaining filters
test('6.Find "say goodbye" button for john', async ({page})=>{

   const goodbyeButton = page.getByRole('listitem')
                         .filter({hasText:'John'})
                         .getByRole('button',{name:'Say Goodbye'})

    await expect(goodbyeButton).toBeVisible()
    await expect(goodbyeButton).toHaveText('Say goodbye')  

});
test('7.Find "say hello" button for Mary', async ({page})=>{

   const helloButton = page.getByRole('listitem')
                         .filter({hasText:'Mary'})
                         .getByRole('button',{name:'Say hello'})

    await expect(helloButton).toBeVisible()
    await expect(helloButton).toHaveText('Say hello')  
});

//Matching multiple locators using .and()
test('8.find"subscribe" buttons using multiple conditions', async({page})=>{
   const subscriptionButton = page
                              .getByRole('button')
                              .and(page.getByTitle('Subscribe',{exact: true}));
   console.log("Subscribe buttons count: ",await subscriptionButton.count());
   await expect(subscriptionButton).toHaveCount(2)
   await expect(subscriptionButton.first()).toBeVisible()
   await expect(subscriptionButton.last()).toBeVisible()
});

//multiple items
test('9.Find details button for done items',async({page})=>
{
   const doneitemsDetails = page
                            .getByRole('listitem')
                            .filter({hasText:'done'})   
                            .getByRole('button',{name:'details'});

    console.log(await doneitemsDetails.count());                        
});

test('10.verify stocks status counts',async({page})=>{
      const instock = page.
                      getByRole('listitem')
                      .filter({hasText:'In stock'})
      const outofstock = page.
                      getByRole('listitem')
                      .filter({hasText:'Out of stock'})
      await expect(instock).toHaveCount(3)
      await expect(outofstock).toHaveCount(2)                
})





