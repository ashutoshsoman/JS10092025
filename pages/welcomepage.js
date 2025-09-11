import { expect }  from '@playwright/test'
export class WelcomePage{

     constructor(page){
        this.page = page;
        this.logoutVisibility =this.page.getByRole('link', { name: 'Log out' });
     }
  async verifywelcomepage(){
    await expect(this.logoutVisibility).toBeVisible();
  }
}

module.exports = {WelcomePage};