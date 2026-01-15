class LoginPage{
    constructor(page)
    {
        this.page = page;
        this.signInbutton= page.locator('#login');
        this.userEmail = page.locator('#userEmail');
        this.password = page.locator('#userPassword');
    }
    async goToLogin()
    {
        await this.page.goto("https://rahulshettyacademy.com/client/auth/login");
    }

    async validLogin(username,password)
    {
        await this.userEmail.fill(username);
        await this.password.fill(password);
        await this.signInbutton.click();
        //await this.page.waitForLoadState('networkidle');
    }
}
module.exports = {LoginPage};