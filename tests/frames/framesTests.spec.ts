//frame() and dramelocator()
/*
An iframe is an html element thats allows webpage to be embedded inside another web page
tags: frame,iframe
frameset --> contains multiple frames

page.frame(locator) - not autowaited
page.frameLocator(locator) - auto waited

page.frames() - return all frames
*/
import {test, expect} from '@playwright/test'
test('handle frames',async({page})=>{

    await page.goto('https://ui.vision/demo/webtest/frames/')
   const frames = page.frames()
   console.log("Number of frames : ",frames.length)
   expect(frames.length).toBe(7)

   //1.page.frame()- not recommended. Doesn't wait and can return null
  const frame1 =  page.frame({url: 'https://ui.vision/demo/webtest/frames/frame_1'})
 //  page.locator('frameset').locator('frame').nth(0)
  // page.locator("frame[src'frame_1.html']")

  if(frame1)
  {
    await frame1.locator("input[name='mytext1']").fill("Hello")
  }
  else{
    console.log("Frame 1 is not available");
  }

  //frameLocator() - recommended. It locates elements inside iframe without creating a frame object
const textname = page.frameLocator("frame[src='frame_1.html']").locator("//center//b")
console.log(await textname.textContent())
})

//inner frames
test('inner frames',async({page})=>
{
    page.goto("https://ui.vision/demo/webtest/frames")
    //parent frame
    const parentframe = page.frameLocator("frame[src='frame_3.html']")
    parentframe.locator("input[name='mytext3']").fill("Welcome")
    //innser frame/child frame
    const childframe = parentframe.frameLocator('iframe')
    await childframe.locator("//span[text()='I am a human']").click()
    await childframe.locator("//span[text()='Web Testing']").click()
    await childframe.locator("//span[text()='Next']").click()
    await childframe.locator("//div[contains(@data-params,'Enter a short text')]//input").fill("Hi its a human")
    await childframe.locator("//div[contains(@data-params,'Enter a long answer')]//textarea").fill('entering long answer')
    await childframe.locator("//div[@role='button' and @aria-label='Submit' ]").click()

    let headingtext = await childframe.locator("//div[@role='heading']").textContent()
    expect(headingtext).toBe("Form Filling Demo Page")
})


