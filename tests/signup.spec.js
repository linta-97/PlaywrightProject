  import { test, expect } from '@playwright/test';
  import { SignUpPage } from "../PageObjects/SignUpPage";
  import  data  from '../utils/LoginCredentials.json'

   const username=data[0].userName
   const password=data[0].password


test.beforeEach(async ({page})=>{

await page.goto('https://www.demoblaze.com/')
  
})

  test('login to the site and sign up', async({page})=>{
 
    let sp= new SignUpPage(page)
    await sp.enterDetails(username,password)
    await sp.clickSignUp()
    await sp.acceptPopUp()
    await page.pause()

  })
  

   test('login to the site and sign up and click close', async({page})=>{

   let sp= new SignUpPage(page)
   await sp.enterDetails(username,password)
   await sp.clickClose()
   await page.pause()

 })
  





