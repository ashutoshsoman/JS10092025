import {expect} from '@playwright/test'
export class LogoutPage{

     constructor(page){
        this.page = page;
        this.clickLogout =this.page.getByRole('link', { name: 'Log out' });
        this.loginVisibility =this.page.getByRole('link', { name: 'Log in' });
     }

async logout(){
     await  this.clickLogout .click();
     await expect(this.loginVisibility).toBeVisible();
}
}

module.exports = {LogoutPage};