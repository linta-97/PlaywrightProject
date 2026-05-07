 
 //import { test, expect } from '@playwright/test';
 import { LoginPage } from '../PageObjects/LoginPage';
 import  data  from '../utils/LoginCredentials.json'
 import fixtures from '../utils/fixture.js'

const {test,expect}=fixtures

test.beforeEach(async ({page})=>{

await page.goto('https://www.demoblaze.com/')

})
 test.only('login to the site with valid credentials', async({loggedin,page})=>{

  //  const username=data[0].userName
  //  const password=data[0].password

  //  const lp= new LoginPage(page)
  //  await lp.enterDetails(username,password)
  //  await lp.clickLoginButton()

   //assertion
   const confirmMsgLoc=page.locator('#nameofuser')
   await expect(confirmMsgLoc).toHaveText('Welcome Linta@97')
   await page.pause()

 })


 test('login to the site with invalid username and valid password', async({page})=>{

    const username=data[1].invalidUserName
    const password=data[1].validPassword

    const lp= new LoginPage(page)
    await lp.enterDetails(username,password)
    await lp.clickLoginButton()
    await page.pause()

 })


 test('login to the site with valid username and invalid password', async({page})=>{

  const username=data[2].validUserName
  const password=data[2].invalidPassword

  const lp= new LoginPage(page)
  await lp.enterDetails(username,password)
  await lp.clickLoginButton()
  await page.pause()

 })


 test('login to the site with invalid username and invalid password', async({page})=>{

  const username=data[3].invalidUserName
  const password=data[3].invalidPassword

  const lp= new LoginPage(page)
  await lp.enterDetails(username,password)
  await lp.clickLoginButton()
  await page.pause()
 
 })




