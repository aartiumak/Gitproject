
import {Locator,Page} from "@playwright/test";


export class LoginPage{
    
   page: Page;
   email: Locator;
   password:Locator ;
   loginButton:Locator;
   errorMessage: Locator;
   LoginPageIdentifier:Locator;

   constructor(page:Page){
   this.page = page
   this.email= this.page.getByPlaceholder('email@example.com')
   this.password= this.page.locator('#userPassword')
   this.loginButton=this.page.locator('#login')
   this.errorMessage=this.page.locator('#toast-container')
   this.LoginPageIdentifier=this.page.locator('[routerlink="/dashboard/"]')


   }

      //method

      async launchUrl(url:string) {
        await this.page.goto(url)

       }

       async loginIntoApplication(username:string,password:string){
        await this.email.fill(username)
        await this.password.fill(password)
        await this.loginButton.click()


       }
   
}
