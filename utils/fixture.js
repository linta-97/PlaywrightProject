import { test as base} from '@playwright/test'
import { LoginPage } from '../PageObjects/LoginPage';
import  data  from '../utils/LoginCredentials.json'
import { expect } from '@playwright/test'

const test= base.extend({

    loggedin:async ({page},use)=>{

   const username=data[0].userName
   const password=data[0].password

   const lp= new LoginPage(page)
   await lp.enterDetails(username,password)
   await lp.clickLoginButton()
   await use(page)

    }

});


export default {test,expect}