// Handling Drop down in playwright:: 

/*
Need to select one or more option from the list of options. 

Drop down will be developed using two was: 
 >> using select as tagname 
 >> using non select tagname

There are two types of drop down as well 
1. Single select 
2. Multi select

if the drop down is developed using *select* TagName then use the inbuilt method provided by playwright
.selectOption()

*/

import {test,expect} from '@playwright/test'

test('drop down developed using select tag', async({page}) =>{

await page.goto('https://testautomationpractice.blogspot.com/')

// find the locator where drop down is available 

const countryDD = await page.locator('#country')
await countryDD.scrollIntoViewIfNeeded()

// there are different select options present. 

// using text value 
await countryDD.selectOption('United Kingdom')
await page.waitForTimeout(2000)

// using value present in the DOM
await countryDD.selectOption({value:'france'})
await page.waitForTimeout(2000)

// using index
await countryDD.selectOption({index:9})
await page.waitForTimeout(3000)

// using label 
await countryDD.selectOption({label:'Japan'})
await page.waitForTimeout(3000)

    // multi select
await page.goto('https://demoqa.com/select-menu')
const multicar = await page.locator('#cars')
await multicar.scrollIntoViewIfNeeded()

await multicar.selectOption(['Volvo' ,'Opel'])
await page.waitForTimeout(3000)
await multicar.selectOption([{label:'Audi'},{index:1}])
await page.waitForTimeout(3000)

})

//=========================================================================================================


test('dropdown using non select ', async({page}) =>


{

    await page.goto('https://demoqa.com/select-menu')

    await page.locator('#withOptGroup').click()

    await page.waitForTimeout(3000)

    await page.getByText('Group 1, option 2').click()

    await page.waitForTimeout(3000)
    
})

test('multi dropdown using non select ', async({page}) =>

    {


    await page.goto('https://demoqa.com/select-menu')

    await page.locator('#react-select-4-input').click()

    await page.waitForTimeout(3000)

    await page.locator('#react-select-4-option-1').click()

    await page.waitForTimeout(3000)

    await page.getByText('Black').last().click()

    await page.waitForTimeout(3000)
    

        


    })
