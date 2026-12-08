

import {test,expect} from '@playwright/test'

test('handling Single Frame', async({page}) =>{


    await page.goto("https://demo.automationtesting.in/Frames.html");

    const framePage = await page.frameLocator('#singleframe');

    await page.waitForTimeout(3000)

     await framePage.locator('[type="text"]').first().fill('Testing Check')

     await page.waitForTimeout(3000)

     await page.getByText('WebTable').click();

     await page.waitForTimeout(3000)
  


}

)


test('handling Nexted Frame', async({page}) =>{

    await page.goto("https://demo.automationtesting.in/Frames.html");
    
    await  page.getByText('Iframe with in an Iframe').click()

    await page.waitForTimeout(3000)

    const outerFrame = await page.frameLocator('#Multiple iframe');

    await page.waitForTimeout(3000)

    const innerFrame = await outerFrame.frameLocator('.iframe-container iframe');

    await page.waitForTimeout(3000)

    await innerFrame.locator('[type="text"]').last().fill('Testing inner frame')

    await page.waitForTimeout(3000)


})