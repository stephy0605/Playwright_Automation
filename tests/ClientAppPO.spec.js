const {test, expect}= require('@playwright/test');
const { assert } = require('console');
const {POManager} = require('../pageobjects/POManager');


test.only('End to end order test case',async ({page})=>
{
    const poManager = new POManager(page);
    console.log(require.resolve('../pageobjects/POManager'));

    const username = "stephy123@gmail.com";
    const password = "Password@123";
    const productName = "iphone 13 pro";
    const products = page.locator('.card-body');
    const loginPage = poManager.getLoginPage();
await loginPage.goToLogin();
await loginPage.validLogin(username,password)
const dashboardPage = poManager.getDashboardPage();
await dashboardPage.searchProductAddCart(productName);

  // go to cart
await dashboardPage.navigateToCart();

  const cartCheckoutPage = poManager.getCartCheckoutPage();

  // verify product in cart
  // productName is whatever you used earlier, e.g. "iphone 13 pro"
await cartCheckoutPage.checkProductInCart(productName);
  // checkout
  await cartCheckoutPage.productCheckout();
  //place Order
  const placeOrderPage = poManager.getPlaceOrderPage();
 await placeOrderPage.placeOrder();

    const successmsg = page.locator(".hero-primary");
    await expect(successmsg).toHaveText(" Thankyou for the order. ");
    console.log(await successmsg.textContent());
    const orderId= await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log("Order ID:",orderId);

    await page.locator("[routerlink*='myorders']").first().click();
    await page.locator("tbody").waitFor();
    // await page.waitForLoadState('networkidle');
    // await page.locator(".container h1").waitFor();
    // await expect(page.locator(".container h1").toBeVisible({ timeout: 10_000 }));
    // await page.waitForLoadState('networkidle');
    const orders = await page.locator("tbody tr");
    const orderCount = await orders.count();
    console.log(orderCount);
    for(let i=0; i<orderCount; i++)
    {
    const checkOrderid = await orders.nth(i).locator("th").textContent();
        if(orderId.includes(checkOrderid))
        {
            await orders.nth(i).locator("button").first().click();
            break;
            
        }
            
    }
    // await page.pause();
   await expect(page.locator(".email-title")).toHaveText(" order summary ");
    const orderDetailsPage= await page.locator(".col-text").textContent();
    expect(orderId.includes(orderDetailsPage)).toBeTruthy();

//   await page.pause();


});