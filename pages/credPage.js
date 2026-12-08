
import {Locator,Page} from "@playwright/test";


export class credPage{
    
   constructor(page){
   this.page = page
   this.email= this.page.getByPlaceholder('email@example.com')
   this.password= this.page.locator('#userPassword')
   this.loginButton=this.page.locator('#login')
   this.errorMessage=this.page.locator('#toast-container')
   this.LoginPageIdentifier=this.page.locator('[routerlink="/dashboard/"]')


   }

      //method

      async launchUrl(url) {
        await this.page.goto(url)

       }

       async loginIntoApplication(username,password){
        await this.email.fill(username)
        await this.password.fill(password)
        await this.loginButton.click()


       }
   
}
