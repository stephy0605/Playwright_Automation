class PlaceOrderPage
{
constructor(page)
{
this.page=page;
this.cardExpiryDate = page.locator(".input.ddl");
this.cardExpiryMonth = page.locator(".input.ddl");
this.cardCVV = page.locator("input.input.txt");
this.cardName = page.locator("input.input.txt");
this.country = page.locator("[placeholder='Select Country']");
this.countryDropdown = page.locator(".ta-results");
this.usernameText = page.locator(".user__name [type='text']");
this.placeOrderButton = page.locator(".user__name [type='text']");
}

async placeOrder()
{
      await this.cardExpiryDate.nth(0).selectOption("04");
      await this.cardExpiryMonth.nth(1).selectOption("20");
      await cardCVV.nth(1).fill("123");
      await this.cardName.nth(2).fill("Stephy");
      //await page.locator("input.input.txt").nth(3).fill("abcd");
      await this.country.pressSequentially("ind",{delay:150})
    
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
        await expect(this.usernameText.first()).toHaveText(username);
        await this.placeOrderButton.click();
}
}

module.exports = {PlaceOrderPage};