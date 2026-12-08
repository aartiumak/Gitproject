// Handling multiple tabs and window:: 

/*
Navigate to url 

Perform the action on the webpage and post action it leads to the generation of an event
this event is named as PopUp event 

*/

import {test,expect} from '@playwright/test'

test('handling multiple tabs', async({page}) =>{

await page.goto('https://demo.automationtesting.in/Windows.html')

const popupPage = page.waitForEvent('popup')
// Popup page is going to store the events (promise) .. pending, rejected, fulfilled

await page.locator('#Tabbed button').click()
const newPage = await popupPage

await newPage.getByText('Downloads').click()
await page.waitForTimeout(3000)

// perform some action on the main page 
// before performing the action bring the page to front
await page.bringToFront()
//await page.waitForTimeout(3000)
await page.getByText('WebTable').click()
await page.waitForTimeout(3000)
await newPage.bringToFront()
await page.waitForTimeout(3000)

})

test('handling multiple windows', async({page}) =>{

await page.goto('https://demo.automationtesting.in/Windows.html')

const popupWindow = page.waitForEvent('popup')
// Popup page is going to store the events (promise) .. pending, rejected, fulfilled

await page.getByText('Open New Seperate Windows').click()

await page.locator('#Seperate button').click()
const windowPage = await popupWindow

await windowPage.getByText('Downloads').click()
await page.waitForTimeout(3000)

await page.bringToFront()
await page.waitForTimeout(3000)
// perform the action on the main page:
await page.getByText('WebTable').click()
await page.waitForTimeout(3000)

})