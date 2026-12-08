
import {test,expect} from '@playwright/test'

test('alert handle' ,async({page}) =>{


    await page.goto('https://testautomationpractice.blogspot.com/')

    page.once("dialog" ,(d) =>{

        d.accept()


    })

    await page.getByRole('button' ,{name:'Simple Alert'}).click()

    await page.waitForTimeout(3000)


//===================================================================================================


    page.once("dialog" ,(dialog) =>{

        dialog.dismiss()
    })


     await page.locator('#confirmBtn').click()
      await page.waitForTimeout(3000)

})

//===================================================================================================





// Handing alerts on the webpage:: 

/*
Purpose of the alert is to provide some information on the page
During the time alert is present on the page, no action will be performed on the page. 

:::::: Alert is called as dialog event inside the playwright. 

There are few types of alert present on the webpage
1. Alert() -- simple alert with some text message having one button as Accept.
2. Confirmation Alert() -- alert with multiple options (OK/cancel)
3. Prompt alert() -- alert with textbox which accept some text value and then either accept or reject

how to handle these alert on web page 
1. accept() -- accepting the alert
2. dismiss() -- rejecting the alert
3. accept(message) - it will put the message inside the text box then perform accept


*/

/*test('handling simple alert', async({page}) =>{

await page.goto('https://testautomationpractice.blogspot.com/')

// provide the alert handling mechanism after the page launch. 
page.once("dialog",(d) =>{
    d.accept()
})

await page.getByRole('button',{name:'Simple Alert'}).click()
await page.waitForTimeout(3000)

page.once("dialog",(dialog) =>{
    dialog.dismiss()
})

await page.locator('#confirmBtn').click()
await page.waitForTimeout(3000)
})

test('prompt alert',async({page}) =>{
   await page.goto('https://testautomationpractice.blogspot.com/')

    page.once("dialog",(d) =>{
        d.accept('Robin')
    })

    await page.locator('#promptBtn').click()
    await page.waitForTimeout(3000)


})*/