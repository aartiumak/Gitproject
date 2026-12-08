// Handling mouse action in playwright:: 
/*
There are certain action that can be performed using mouse: 

click/left click ---  click() / click({button:'left'})
right Click ----- click({button:'right'})
scroll ----- scrollIntoViewIfNeeded()
hover ------ hover()
double click ----- dblClick()
drag and drop ---- find the source locator and destination locator then use down and up method
        down - will drag the element 
        up - will drop the element

*/

import {test,expect} from '@playwright/test'

test('double click and right click', async({page}) =>{

await page.goto('https://demo.guru99.com/test/simple_context_menu.html')

await page.getByText('right click me').click({button:'right'})
await page.waitForTimeout(2000)

await expect(page.getByText('Paste')).toBeVisible() // for validation
await page.getByText('Paste').click()

// double click action 
await page.getByRole('button',{name:'Double-Click Me To See Alert'}).dblclick()
await page.waitForTimeout(3000)
console.log('Double click is performed');

})

// scroll action 
test('Scroll action', async({page}) =>{

    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.getByRole('link',{name:'Hidden Elements & AJAX'}).scrollIntoViewIfNeeded()
    await page.waitForTimeout(3000)
})

// Mouse hover 
test('Mouse hover',async({page}) =>{

await page.goto('https://www.spicejet.com/')
await page.getByText('Travel Policies').hover() 
//  write the validation for hover
await expect(page.getByText('Tariffs')).toBeVisible()
await page.waitForTimeout(3000)
})

// drag and drop action 

test('drag and drop', async({page}) =>{

await page.goto('https://testautomationpractice.blogspot.com/')

// find the source locator and target locator
const sourceLocator = await page.locator('#draggable')
const targetLocator = await page.locator('#droppable')

await sourceLocator.scrollIntoViewIfNeeded()
await page.waitForTimeout(3000)
await sourceLocator.hover()
await page.mouse.down() // down method is used to drag the element 

// drop to the target Locator 
await targetLocator.hover()
await page.mouse.up() // up is used to drop the element 
await page.waitForTimeout(3000)

// validate if dropped or not
await expect(page.locator('#droppable')).toHaveText('Dropped!')

})


//Keyboard action code


test('Keyboard actions', async({page}) =>{

await page.goto('https://demoqa.com/automation-practice-form')

await page.locator('#firstName').fill('Robn')
await page.waitForTimeout(3000)

// press on left arrow 
await page.keyboard.press('ArrowLeft')
//await page.waitForTimeout(3000)
await page.keyboard.type('i')
//await page.waitForTimeout(3000)

await page.keyboard.press('ArrowRight')
////await page.waitForTimeout(3000)
await page.keyboard.press('Space')
//await page.waitForTimeout(3000)
await page.keyboard.type('S')
//await page.waitForTimeout(2000)

await page.keyboard.press('Tab')
//await page.waitForTimeout(2000)
await page.keyboard.type('Roy')
//await page.waitForTimeout(3000)

})