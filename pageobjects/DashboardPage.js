class DashboardPage
{
    constructor(page)
    {
            this.products = page.locator('.card-body');
            this.productText = page.locator('.card-body b')
            this.cart = page.locator("[routerlink*='cart']")
            this.succsessToast = page.locator('#toast-container').locator("[aria-label='Product Added To Cart']");
            this.cartItems = page.locator("div li");
    }
async searchProductAddCart(productName)
{
    await this.productText.first().waitFor();
    const productTittle = await this.productText.allTextContents();
    console.log(productTittle);
    const count = await this.products.count();
    console.log(count);
    for(let i=0; i<count; ++i)
    {
    if(await this.products.nth(i).locator("b").textContent() ==productName)
    {
        console.log(productName);
        //add to cart
        await this.products.nth(i).locator("text= Add To Cart").click();
        break;
    }
       
    }
    // check toast
       
    //await expect(this.succsessToast).toBeVisible();
 
}
async navigateToCart()
{
      await this.cart.click();
      await this.cartItems.first().waitFor();

}
}
module.exports={DashboardPage};