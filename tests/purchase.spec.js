 
import { test, expect } from '@playwright/test';
import  data  from '../utils/LoginCredentials.json'
import purchaseData from '../utils/PurchaseDetails.json'
import { PurchasePage } from '../PageObjects/PurchasePage';

const username=data[0].userName
const password=data[0].password


const name=purchaseData[0].name
const country=purchaseData[0].country
const city=purchaseData[0].city
const card=purchaseData[0].card
const month=purchaseData[0].month
const year=purchaseData[0].year

test.beforeEach(async ({page})=>{

await page.goto('https://www.demoblaze.com/')
  
})

test('purchase mobile phone and add to cart', async({page})=>{

  
  const pp=new PurchasePage(page)
  await pp.loginAndenterDetails(username,password)
  await pp.clickLoginButton()
  await pp.selectProduct()
  await pp.clickAddToCart()
  await pp.acceptPopUp()
  await pp.clickCartIcon()
  await pp.clickPlaceHolderButton()
  await pp.enterPurchaseDetails(name,country,city,card,month,year)

  //assertion
  const orderMsgLoc=page.getByText('Thank you for your purchase!')
  await expect(orderMsgLoc).toHaveText('Thank you for your purchase!')
  await page.pause()


})


test('purchase monitor and add to cart', async({page})=>{

  
  const pp=new PurchasePage(page)
  await pp.loginAndenterDetails(username,password)
  await pp.clickLoginButton()
  await pp.clickMonitorIcon()
  await pp.selectMonitor()
  await pp.clickAddToCart()
  await pp.acceptPopUp()
  await pp.clickCartIcon()
  await pp.clickPlaceHolderButton()
  await pp.enterPurchaseDetails(name,country,city,card,month,year)
  await pp.confirmOrderPlaced()
  await page.pause()


})