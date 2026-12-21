import{test, expect } from '@playwright/test';

test('Testing SVG elements',async({page})=>{
 
    await page.goto("https://sdetqa.vercel.app/autoplay")
    const circle = page.locator('svg circle.shape')
    await expect(circle).toBeVisible()
    await circle.click()

    const rectangle = page.locator('svg rect.shape')
    await expect(rectangle).toBeVisible()
    await rectangle.click()

    const polygon = page.locator('svg polygon.shape')
    await expect(polygon).toBeVisible()
    await polygon.click()

    const ellipse = page.locator('svg ellipse.shape')
    await expect(ellipse).toBeVisible()
    await ellipse.click()
    
    //count icons
    const shapes = page.locator('.shape')
    console.log(await shapes.count())
    expect(shapes).toHaveCount(4)  
});

test('Handle svg bar charts',async({page})=>{

    //click specific bar
    await page.goto("https://sdetqa.vercel.app/autoplay")
    await page.locator('svg rect').nth(2).click()
    
    //bar counts
    const bars = await page.locator('svg').nth(1).locator('rect')
    expect(await bars.count()).toBe(5);
    const barscount = await bars.count()

    const text = await page.locator('svg').nth(1).locator('text')
    expect(await text.count()).toBe(5);
    const textcount = await text.count()
    
    //print labels with its heights
    for(let i =0;i<barscount;i++)
    {
        const label = await text.nth(i).textContent()
        const height = await bars.nth(i).getAttribute('height')
        console.log(`${label} : ${height}`);
    }

    //highest height
    let maxheight = 0;
     for(let i =0;i<barscount;i++)
    { 
        const height =Number(await bars.nth(i).getAttribute('height'))
        if(maxheight<height)
        {
            maxheight = height
        }
    }
    console.log(`Max height : ${maxheight}`);
})
