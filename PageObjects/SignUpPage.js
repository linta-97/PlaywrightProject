export class SignUpPage{

constructor(page){

this.page=page
this.signUpIconLoc=page.locator('#signin2')
this.userNameLoc=page.locator('#sign-username')
this.passwordLoc=page.locator('#sign-password')
this.signUpBtnLoc=page.getByRole('button', { name: 'Sign up' })
this.closeBtnLoc=page.getByRole('button', { name: 'Close' }).nth(1)

}


async loadUrl(){

    await this.page.goto('https://www.demoblaze.com/')

}

async enterDetails(userName,pwd){

    await this.signUpIconLoc.click()
    await this.userNameLoc.fill(userName)
    await this.passwordLoc.fill(pwd)
    
}

async clickSignUp(){

  await this.signUpBtnLoc.click()

}

async clickClose(){

  await this.closeBtnLoc.click()

}

async acceptPopUp(){

    this.page.on('dialog', async dialog => await dialog.accept())
}

}