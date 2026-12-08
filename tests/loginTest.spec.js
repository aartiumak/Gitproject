import {test,expect} from '@playwright/test'
import {credPage} from '../pages/credPage'


import data from '../testdata/login.json'


let lps
test.beforeEach(async({page})=>{
 lps = new credPage(page)
 await lps.launchUrl(data.url)

})


test('valid login' ,async({}) =>{
await lps.loginIntoApplication(data.email,data.password)
await expect(lps.LoginPageIdentifier).toBeVisible()
})


test('Invalid login' ,async({}) =>{
await lps.loginIntoApplication(data.email,data.invalidPassword)
await expect(lps.errorMessage).toBeVisible()
})

