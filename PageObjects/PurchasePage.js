import { expect } from '@playwright/test';
export class PurchasePage{

constructor(page){

    this.page=page
    this.loginIconLoc=page.locator('#login2') 
    this.userNameLoc=page.locator('#loginusername')
    this.password=page.locator('#loginpassword')
    this.loginBtnLoc=page.getByRole('button', { name: 'Log in' })
    this.myProduct=page.getByRole('link', { name: 'Samsung galaxy s6' })
    this.addToCart=page.getByRole('link', { name: 'Add to cart' })
    this.cartIcon=page.locator('#cartur')
    this.placeOrderBtnLoc=page.getByRole('button', { name: 'Place Order' })
    this.nameLoc=page.locator('#name')
    this.countryLoc=page.locator('#country')
    this.cityLoc=page.locator('#city')
    this.creditCardLoc=page.locator('#card')
    this.monthLoc=page.locator('#month')
    this.year=page.locator('#year')
    this.purchaseBtnLoc=page.getByRole('button', { name: 'Purchase' })
    this.monitorIcon=page.getByRole('link', {name:'Monitors'})
    this.myMonitorProduct=page.getByRole('link', { name: 'Apple monitor 24' })


}



async loginAndenterDetails(userName,pwd){

     await this.loginIconLoc.click()
     await this.userNameLoc.fill(userName)
     await this.password.fill(pwd)
}

async clickLoginButton(){

    await this.loginBtnLoc.click()
}


async selectProduct(){
 
    this.myProduct.click()


}
async clickAddToCart(){

    this.addToCart.click()
  
}


async acceptPopUp(){

    this.page.on('dialog', async dialog => await dialog.accept())
}

async clickCartIcon(){

    this.cartIcon.click()
}


async clickPlaceHolderButton(){

    this.placeOrderBtnLoc.click()
}

async enterPurchaseDetails(name,country,city,card,month,year){

    
    this.nameLoc.fill(name)
    this.countryLoc.fill(country)
    this.cityLoc.fill(city)
    this.creditCardLoc.fill(card)
    this.monthLoc.fill(month)
    this.year.fill(year)
    this.purchaseBtnLoc.click()
    

}


async clickMonitorIcon(){
     this.monitorIcon.click()
}

async selectMonitor(){

     this.myMonitorProduct.click()
}

}
