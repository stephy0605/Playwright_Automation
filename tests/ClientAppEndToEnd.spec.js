const {test, expect}= require('@playwright/test');
const { assert } = require('console');
test.only('Registration',async({page})=>
{
const email = "stephyj@gmail.com";
const password = "Password@123";
const url = page.goto("https://rahulshettyacademy.com/client/auth/login");
await url;
await page.locator('.text-reset').click();
await page.locator('#firstName').fill("Stephy");
await page.locator('#lastName').fill("John");
await page.locator('#userEmail').fill(email);
await page.locator('#userMobile').fill("9847574545");
await page.locator("[formcontrolname='occupation']").selectOption("3: Engineer");
await page.locator("[value='Female']").click();
await expect(page.locator ("[value='Female']")).toBeChecked();
await page.locator('#userPassword').fill(password);
await page.locator('#confirmPassword').fill(password);
await page.locator("[type='checkbox']").click();
await page.locator("#login").click();
//console.log(await page.locator("[role='alert']").textContent());
// const alert = page.locator("[role='alert']");
// if(await page.locator("[role='alert']").textContent()){
// console.log(await page.locator("[role='alert']").textContent());
//  }
// else{
     
await expect(page.locator('.headcolor')).toContainText("Successfully");
console.log("Registration successfully");
await page.locator(".btn.btn-primary").click();
console.log(await page.locator('.login-title').textContent());
}
);

test('End to end order test case',async ({page})=>
{
    const email = "stephy123@gmail.com";
    const password = "Password@123";
    const productName = "iphone 13 pro";
    const products = page.locator('.card-body');
 const url = page.goto("https://rahulshettyacademy.com/client/auth/login");

// await url;
// await page.locator('.text-reset').click();
// await page.locator('#firstName').fill("Stephy");
// await page.locator('#lastName').fill("John");
// await page.locator('#userEmail').fill(email);
// await page.locator('#userMobile').fill("9847574545");
// await page.locator("[formcontrolname='occupation']").selectOption("3: Engineer");
// await page.locator("[value='Female']").click();
// await expect(page.locator ("[value='Female']")).toBeChecked();
// await page.locator('#userPassword').fill(password);
// await page.locator('#confirmPassword').fill(password);
// await page.locator("[type='checkbox']").click();
// await page.locator("#login").click();
// //console.log(await page.locator("[role='alert']").textContent());
// // const alert = page.locator("[role='alert']");
// // if(await page.locator("[role='alert']").textContent()){
// // console.log(await page.locator("[role='alert']").textContent());
// //  }
// // else{
// await expect(page.locator('.headcolor')).toContainText("Successfully");
// await page.locator(".btn.btn-primary").click();
// console.log(await page.locator('.login-title').textContent());

await page.locator('#userEmail').fill(email);
await page.locator('#userPassword').fill(password);
await page.locator('#login').click();

console.log(await page.title());
// await page.waitForLoadState('networkidle');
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
  //await page.waitForLoadState('networkidle');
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