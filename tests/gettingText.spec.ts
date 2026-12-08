
import{test,expect} from 'playwright/test'

test('getting text' , async ({page}) =>

    {

        await page.goto('https://testautomationpractice.blogspot.com/')

        const singleText = await page.getByText('Data Entry Form').textContent()

        console.log(singleText)


        const allText = await page.locator('h2.title').allTextContents()

        console.log(allText)





    })