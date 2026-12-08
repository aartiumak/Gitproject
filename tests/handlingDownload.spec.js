// Handling file downloads:: 

/*
1. Launch url 
2. when clicked on the download link a event will trigger , the event is called download event
    const downloadresult = page.waitForEvent('download')
3. wait for the event to complete 
    const fd = await download // fd refers to download class
4. Using path.join, join the current dir to the download directory
5. Read the file that is downloaded inside the download folder. 
    fd.suggestedFileName()
6. save the file and do some validation 


*/

import {test,expect} from '@playwright/test'

import path from 'node:path'

test('handling download' , async ({page}) =>
    
    
    {

         await page.goto('https://testautomationpractice.blogspot.com/p/download-files_25.html');
         
         await page.locator('#generatePdf').click()

         const downloadresult = page.waitForEvent('download')

         await page.locator('#pdfDownloadLink').click()

         const download = await downloadresult

         const  downloadDir = path.join(__dirname,'../download')

         const fileName = download.suggestedFilename()

         const filePath =path.join(downloadDir,fileName)

         download.saveAs(filePath)



         











})