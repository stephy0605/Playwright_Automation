const {test, expect}= require('@playwright/test');
const { assert } = require('console');

test('Browser context Playwright test',async ({browser})=>
{
 const context = await browser.newContext();
 const page = await context.newPage();
 await page.goto("https://rahulshettyacademy.com/");



});


test('page context Playwright test',async ({page})=>
{

 await page.goto("https://google.com/");



});

test('Check the title Playwright test',async ({page})=>
{

 await page.goto("https://google.com/");
 console.log(await page.title());
 await expect(page).toHaveTitle("Google");


});

test('Locators Playwright test',async ({page})=>
{

 await page.goto("https://testautomationpractice.blogspot.com/");
 console.log(await page.title());
 await expect(page).toHaveTitle("Automation Testing Practice");
await page.locator("#name").fill("Stephy");
await page.locator("#email").fill("stephyjohn@gmail.com");
await page.locator("[id='phone']").fill("9809087683");
await page.locator("[id='textarea']").fill("122, trigorgan, kinnegad")
await page.locator("[id='female']").click;



});

test.only('Assersion - alert displayed  plyright test',async ({page})=>
{
    const url = page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const userName = page.locator('#username');
const password = page.locator("[name = 'password']");
const loginButton = page.locator("#signInBtn");

await url;
await userName.fill("stephy");
await password.fill("password");
await loginButton.click();
console.log(await page.locator("[style*='block']").textContent());
await expect(page.locator("[style*='block']")).toContainText('Incorrect');
await userName.clear();
await userName.fill("rahulshettyacademy");
await password.clear();
await password.fill("learning");
await loginButton.click();
console.log(await page.title());
console.log (await page.locator('.card-body a').first().textContent());
console.log (await page.locator('.card-body a').nth(1).textContent());
console.log (await page.locator('.card-body a').allTextContents());


});

test('Assigment plyright test',async ({page})=>
{
    const email = "123abcdefffff@gmail.com";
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
expect (page.locator ("[value='Female']")).toBeChecked();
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
await page.locator(".btn.btn-primary").click();
console.log(await page.locator('.login-title').textContent());
await page.locator('#userEmail').fill(email);
await page.locator('#userPassword').fill(password);
await page.locator('#login').click();
console.log(await page.title());
console.log(await page.locator('.card-body b').nth(0).textContent());
console.log(await page.locator('.card-body b').allTextContents());

//}
//console.log(await page.locator('.headcolor').textContent());


// await page.pause();

});
