//File uploads Code : 

// Handling file uploads in playwright:::

/*
File uploads on web Page 
There are two types of file uploads
1. Single file uploads 
2. Multi File uploads

navigate to url 
Find the location where file uploads is needed 
Provide the file path 
and click on upload button

In order to upload the file using playwright , there is an method that need to be used, 
setInputFiles('location of the file')

*/


import {test,expect} from '@playwright/test'
import path from 'node:path'


test('Single file uploads', async({page}) =>{

// navigate to url 
await page.goto('https://testautomationpractice.blogspot.com/')

// find the location where we need to upload the file. 
await page.locator('#singleFileInput').setInputFiles("C:/Users/aarti/OneDriveP/ictures/New folder/OIP (1).webp")

await page.waitForTimeout(2000)


await page.getByText('Upload Single File').click()

await page.waitForTimeout(3000)

const text = await page.locator('#singleFileStatus').textContent()

console.log(text);


})
test('Multi file uploads', async({page}) =>{

// navigate to url 
await page.goto('https://testautomationpractice.blogspot.com/')


// find the location where we need to upload the file. 
await page.locator('#multipleFilesInput').setInputFiles(["C:/Users/aarti/OneDrive/Pictures/New folder/OIP (2).webp",
    "C:/Users/aarti/OneDriveP/ictures/New folder/OIP (1).webp"])


await page.waitForTimeout(2000)

await page.getByText('Upload Multiple Files').click()

await page.waitForTimeout(3000)

})

// using testdata folder 

test('Single file uploads using testdata', async({page}) =>{

// navigate to url 
await page.goto('https://testautomationpractice.blogspot.com/')

console.log(__dirname);

const filePath = await path.join(__dirname, '../testdata/logo.png')

// find the location where we need to upload the file. 
await page.locator('#singleFileInput').setInputFiles(filePath)

await page.waitForTimeout(2000)

await page.getByText('Upload Single File').click()

await page.waitForTimeout(3000)

})
test('Multi file uploads using testdata', async({page}) =>{

// navigate to url 
await page.goto('https://testautomationpractice.blogspot.com/')

console.log(__dirname);

const file1 = await path.join(__dirname, '../testdata/logo.png')

const file2 = await path.join(__dirname, '../testdata/rivers.jpg')
// find the location where we need to upload the file. 
await page.locator('#multipleFilesInput').setInputFiles([file1, file2])

await page.waitForTimeout(2000)

await page.getByText('Upload Multiple Files').click()

await page.waitForTimeout(3000)

})