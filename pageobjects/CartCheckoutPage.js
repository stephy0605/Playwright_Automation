const { expect } = require("@playwright/test");
class CartCheckoutPage
{
    constructor(page)
    {
        this.page = page;
        this.cartList = page.locator("div li");
        //this.productInCart = page.locator('h3', { hasText: productName });
        this.checkoutButton = page.locator("text=Checkout")

    }
productInCart(productName) {
    return this.page.locator("h3", { hasText: productName });
  }
async checkProductInCart(productName)
{
    await this.cartList.first().waitFor();
    await expect(this.productInCart(productName)).toBeVisible();
}

async productCheckout()
{
    await this.checkoutButton.click();

}
    
}
module.exports={CartCheckoutPage};