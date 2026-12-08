//understanding locator in playwright

/*Locator-Identify the element on the WebPage
so automation can communicate with the element on the Webpage  

Different ways to find locator

1.Using CSS based loactors
->using ID
->using Class
->Using attribute
2.Using Special getBy Locators
3.xpath(not recommended)


1.Understanding locator using ID

<input placeholder="Full Name" id='username' class="mr-sm-2 form-control" type="text">

input-- tagname
placeholder,id,class,type -- attributes
Full Name,userName,mr-sm-2 form-control,text--attributes value

======================Syntax for ID==============================================
1.#idvalue -------------------------- #userName
2.tagname#idvalue--------------------input#userName

If the id matches more than one place and other match is present inside
either <Script> or<style> tag then playwright will not consider that locator


//if the locator is present more than one place then user below methods
1.first()--page.locator('#username').first().fill()
2.last()--page.locator('#username').last().fill()
3.nth(index)-- page.locator('#username').nth(3).fill()

=====================================locator using class=========================
<input placeholder ="Full Name" id="userName" class="mr-sm-2 form-control" type ="text">

if the class attribute is present in the DOM then follow below approach
if there is a space between the class name,it means two class is used in one attributes

1. .classname -------    .mr-sm-2 form-control

2. tagname.classname ----- input.mr-sm-2.form-control

//if there is space between the name of the  class then remove the space and fill with . before the class name.

3. classname.classname.classname -----------.mr-sm-2.form-control

======================================Using Atrributes=============================

<input placeholder ="Full Name" id="userName" class="mr-sm-2 form-control" type ="text">

[attributename=attributeValue]
[placeholder="Full Name"]
[id="userName"]

//Special GetBy Locators

There are 7 different special get by locators are present ---------

1. getByRole() ------  diffent roles are like button,link,checkbox etc
2. getBytext() ------  Identify the element based on text value
3. getByPlaceholder() ---- identify the element based on placeholder  attribute
4. getByTestId() ---- Using testId find the locators
5. getByLabel() --- Using lable present on the page
6. getByTitle() ----  Using title of the element
7. getByAltText() ----  for image

*/
 import {test,expect} from '@playwright/test'


 test('locator check', async({page}) =>{

    
    await page.goto('')
    await page.locator('').last().fill('')
    await page.waitForTimeout(3000)
    
    //getByText()
    await page.getByText('').click();
    await page.getByText('').click();
    await page.getByText('').click();
    
    //getByPlaceholder
    await page.getByPlaceholder('').click()
    await page.getByPlaceholder('')
    await page.getByPlaceholder('')

    //getByTestId()
    await page.getByTestId('')
    await page.getByTestId('')

    //getByLabel
    await page.getByLabel('')
    await page.getByLabel('')

    //getByTitle
     await page.getByTitle('').click()
     await page.getByTitle('')
     await page.getByTitle('')



    //getByAltText()

    await page.getByAltText('')
    await page.getByAltText('')


    //getByRole

    await page.getByRole('button' , {name :''} );
    await page.getByRole('button' , {name :''} );
    await page.getByRole('button' , {name :''} );
    await page.getByRole('radio' , {name :''} );
    await page.getByRole('checkbox' , {name :''} );
    await page.getByRole('link' , {name :''} );








 })





