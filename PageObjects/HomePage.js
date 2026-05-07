
import { expect } from '@playwright/test';
export class HomePage{

constructor(page){

this.page=page
this.logoutBtnLoc=page.locator('#logout2')
this.loginIconLoc=page.locator('#login2') 

}

async clickLogoutButton(){

await this.logoutBtnLoc.click()

}


}