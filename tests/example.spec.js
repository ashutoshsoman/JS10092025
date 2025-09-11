// @ts-check
import {BrowserUtils} from '../browserutils/browserutils.js';
//import {HomePage} from '../pages/homepage.js';
import  { LoginPage } from  '../pages/loginpage.js';
import  { LogoutPage } from  '../pages/logoutpage.js';
import { WelcomePage } from '../pages/welcomepage.js';
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {

  const  lp = new LoginPage(page);
  const wp = new WelcomePage(page);
  const lop = new LogoutPage(page);
   
  
  await BrowserUtils.invokeapp(page);
  await lp.login();
  await  wp.verifywelcomepage();
  await lop.logout();
   
 
});
