
import {test,expect} from '@playwright/test'

test('radio button', async({page}) =>{


await page.goto('https://testautomationpractice.blogspot.com/')


const  radioButton= page.getByText('')

await page.waitForTimeout(2000)

await  radioButton.scrollIntoViewIfNeeded()

await page.waitForTimeout(2000)

await  radioButton.click()

await page.waitForTimeout(2000)

})


//=============================================Checkbox========================================================


test('checkbox handling', async({page}) =>{


await page.goto('https://testautomationpractice.blogspot.com/')


const  days= page.getByRole('checkbox',{name:''})

await page.waitForTimeout(2000)

await  days.scrollIntoViewIfNeeded()

await page.waitForTimeout(2000)

await  days.click()

await page.waitForTimeout(2000)

await  days.click()

await page.waitForTimeout(2000)

//==========================================================================

await  days.check()

await page.waitForTimeout(2000)

await  days.check()

await page.waitForTimeout(2000)

await  days.uncheck()

await page.waitForTimeout(2000)

})









