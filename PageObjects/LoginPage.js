import { expect } from '@playwright/test';
export class LoginPage{

constructor(page){

    this.page=page
    this.loginIconLoc=page.locator('#login2') 
    this.userNameLoc=page.locator('#loginusername')
    this.password=page.locator('#loginpassword')
    this.loginBtnLoc=page.getByRole('button', { name: 'Log in' })
    

}


async loadURL(){

    await this.page.goto('https://www.demoblaze.com/')

}

async enterDetails(userName,pwd){

     await this.loginIconLoc.click()
     await this.userNameLoc.fill(userName)
     await this.password.fill(pwd)
}

async clickLoginButton(){

    await this.loginBtnLoc.click()
}

async clickLogOut(){

    await this.logoutIconLoc.click()
}


}
