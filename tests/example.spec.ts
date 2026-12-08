import { test, expect } from '@playwright/test';
import path from 'path';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});



test('has url', async ({ page }) => {


    await page.goto('https://testautomationpractice.blogspot.com/')

    await expect(page).toHaveTitle('Automation Testing Practice');

    await page.getByRole('textbox', {name:'Enter Name'}).fill('Aarti')

    await page.getByRole('textbox',{name:'Enter EMail'}).fill('aartiumak03@gmail.com')

    await page.getByRole('textbox',{name:'Enter Phone'}).fill('9011453822')

    await page.getByRole('textbox',{name:'Address'}).fill('Hinjewadi')

    await page.getByRole('radio',{name:'Female'}).click()

    await page.getByRole('checkbox',{name:'Sunday'}).check()
   
    const dropdown= 'select#country'

    await page.selectOption(dropdown ,{ value:'india'})
    
    const dropdown1= 'select#colors'

    await page.selectOption(dropdown1 ,{ label:'Green'})

    const dropdown2= 'select#animals'

    await page.selectOption(dropdown2 ,{ label:'Cat'})
    
    await page.locator('#datepicker').fill('11/14/2026');

    await page.locator('#txtDate').fill('11/14/2026');
    
      await page.locator('#start-date').fill('11/14/2026')

      await page.locator('#end-date').fill('11/14/2026')

      await page.getByRole('button',{name:'Submit'}).click();

      await page.locator('#singleFileInput').setInputFiles('C:\Users\aarti\OneDrive\Pictures\playwright\playwrite class 1.txt')

      await page.getByRole('button',{name:'Upload Single File'}).click()

      await page.locator('#multipleFilesInput').setInputFiles([path.join('C:\Users\aarti\OneDrive\Pictures\playwright\playwrite class 1.txt'),
        path.join('C:\Users\aarti\OneDrive\Pictures\playwright\playwrite class 1.txt'),
        path.join('C:\Users\aarti\OneDrive\Pictures\playwright\playwrite class 1.txt')])

     await page.getByRole('button',{name:'Upload Multiple Files'}).click()

     const rows = await page.locator('')

     const count = await rows.count();

     for(let  i =0; i<count; i++){

      const data = await rows.nth(i).locator('');

      console.log(await data.allTextContents());





     }





}
)




