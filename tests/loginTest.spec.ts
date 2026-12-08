import {test,expect} from '@playwright/test'
import {LoginPage} from '../pages/loginPage'


const url= 'https://rahulshettyacademy.com/client/#/auth/login'
let email='jegow99556@flosek.com'
let password='Test@123'
let errorMessage='Incorrect email or password'
let invalidPassword='sdfvdafjvcja'


let lp:LoginPage
test.beforeEach(async({page})=>{
 lp = new LoginPage(page)
 await lp.launchUrl(url)

})


test('valid login' ,async({page}) =>{
//const lp= new LoginPage(page)
//await lp.launchUrl(url)
await lp.loginIntoApplication(email,password)
await expect(lp.LoginPageIdentifier).toBeVisible()



})

test('Invalid login' ,async({page}) =>{

//const lp= new LoginPage(page)
//await lp.launchUrl(url)
await lp.loginIntoApplication(email,invalidPassword)
await expect(lp.errorMessage).toBeVisible()





})

