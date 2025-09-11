const testdata =  require('../config/global.json')
import {expect} from '@playwright/test'

export class BrowserUtils{

     constructor(page){
        this.page = page;
        this.visibilitylogin =  this.page.getByRole('link', { name: 'Log in' });
     }

     static async invokeapp(page){
         await page.goto(testdata.url);
         
     }

}

module.exports = {BrowserUtils}