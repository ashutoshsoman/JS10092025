class LoginPage{

     constructor(page){
        this.page = page;
        this.clickLogin = this.page.getByRole('link', { name: 'Log in' });
        this.clickUsername = this.page.locator('#loginusername');
        this.fillUsername = this.page.locator('#loginusername');
        this.clickpswd = this.page.locator('#loginpassword');
        this.fillpswd= this.page.locator('#loginpassword');
        this.clickLoginButton= this.page.getByRole('button', { name: 'Log in' });

     }

     async login(){
        await this.clickLogin.click();
        await this.clickUsername.click();
        await this.fillUsername.fill('pavanol');
        await this.clickpswd.click();
        await this.fillpswd.fill('test@123');
        await this.clickLoginButton.click();
     }

}

module.exports = {LoginPage};