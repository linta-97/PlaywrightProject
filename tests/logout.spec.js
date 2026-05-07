import { test,expect } from '@playwright/test';
import { LoginPage } from '../PageObjects/LoginPage';
import { HomePage } from '../PageObjects/HomePage';
import  data  from '../utils/LoginCredentials.json'

test.beforeEach(async ({page})=>{

await page.goto('https://www.demoblaze.com/')
  
})

test('login with valid credentials and logout from the site',async({page})=>{

 const username=data[0].userName
 const password=data[0].password

 const lp=new LoginPage(page)
 await lp.enterDetails(username,password)
 await lp.clickLoginButton()

 const hp=new HomePage(page)
 await hp.clickLogoutButton()

//assertion
 const loginBtnLoc=page.locator('#login2') 
 await expect(loginBtnLoc).toBeVisible()
 
 await page.pause()

})