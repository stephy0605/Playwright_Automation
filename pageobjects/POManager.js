const { LoginPage } = require('./LoginPage');
const { DashboardPage } = require('./DashboardPage');
const {CartCheckoutPage } = require('./CartCheckoutPage');

class POManager
{
    constructor(page)
    {
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashboardPage = new DashboardPage(this.page);
        this.cartCheckoutPage = new CartCheckoutPage(this.page);

        
    }

    //custon methods
    getLoginPage()

    {
        return this.loginPage;
        
    }
    getDashboardPage()
    {
        return this.dashboardPage;
    }
    getCartCheckoutPage()
    {
        return this.cartCheckoutPage;
    }

}
module.exports = {POManager};