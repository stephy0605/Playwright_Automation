const {test, expect}= require('@playwright/test');
const { assert } = require('console');
let webContext;
test.beforeAll(async({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    const email = "stephy123@gmail.com";
    const password = "Password@123";
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator('#userEmail').fill(email);
    await page.locator('#userPassword').fill(password);
    await page.locator('#login').click();
    //await page.waitForLoadState('networkidle');
    await context.storageState({path:'state.json'});
    webContext = await browser.newContext({storageState:'state.json'});
})

test('End to end order test case', async ()=>
{
    
    const productName = "iphone 13 pro";
    const page= await webContext.newPage();  // create new page and injecting login session
    await page.goto("https://rahulshettyacademy.com/client");

    const products = page.locator('.card-body');
    
console.log(await page.title());
await page.waitForLoadState('networkidle');
await page.locator('.card-body b').first().waitFor();
// console.log(await page.locator('.card-body b').nth(0).textContent());

console.log(await page.locator('.card-body b').allTextContents());
const count = await products.count();
console.log(count);
for(let i=0; i<count; ++i)
{
if(await products.nth(i).locator("b").textContent() ==productName)
{
    console.log(productName);
    //add to cart
    await products.nth(i).locator("text= Add To Cart").click();
    break;
}
}

// check toast
const toast = page
  .locator('#toast-container')
  .locator("[aria-label='Product Added To Cart']");

await expect(toast).toBeVisible();

  // go to cart
  await page.locator("[routerlink*='cart']").click();
  await page.waitForLoadState('networkidle');
  await page.locator("div li").first().waitFor();

  // verify product in cart
  // productName is whatever you used earlier, e.g. "iphone 13 pro"
  const productInCart = page.locator('h3', { hasText: productName });
  await expect(productInCart).toBeVisible();

  // checkout
  await page.locator("text=Checkout").click();
  console.log(await page.locator('.item__details').allTextContents());
  await page.locator(".input.ddl").nth(0).selectOption("04");
  await page.locator(".input.ddl").nth(1).selectOption("20");
  await page.locator("input.input.txt").nth(1).fill("123");
  await page.locator("input.input.txt").nth(2).fill("Stephy");
  //await page.locator("input.input.txt").nth(3).fill("abcd");
  await page.locator("[placeholder='Select Country']").pressSequentially("ind",{delay:150})
    const countryDropdown = page.locator(".ta-results");
    await countryDropdown.waitFor();

  const optionCount = await countryDropdown.locator("button").count();
 
  for(let i=0; i<optionCount; i++)
{
    const text = await countryDropdown.locator("button").nth(i).textContent();
    if(text==" India")
    {
        await countryDropdown.locator("button").nth(i).click();
        break
    }
   
}
    await expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
    await page.locator(".action__submit").click();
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