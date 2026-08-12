//convert clientapp code using special locators

const { expect,test } = require("@playwright/test");

test('@web Client app login', async({page})=> {
    await page.goto("https://www.saucedemo.com/")
    await page.getByPlaceholder("Username").fill("standard_user")
    await page.getByPlaceholder("Password").fill("secret_sauce")
    await page.getByRole('button',{name: 'Login'}).click()
    await page.waitForLoadState('networkidle')
    await page.getByText("Sauce Labs Backpack", {exact: true}).waitFor()
    const titles= await page.locator(".inventory_item_name ").allTextContents()
    console.log(titles)
    const product=await page.locator(".inventory_item")
    const productName= 'Sauce Labs Backpack'
    const count= await product.count()
    console.log(count)
    for(let i=0; i<count; i++){
        if(await product.nth(i).locator(".inventory_item_name ").textContent()===productName){
            await product.nth(i).getByRole('button',{name: 'Add to cart'}).click()
            break
        }
    } 
    await page.locator("#shopping_cart_container").click()
    await page.getByText('Sauce Labs Backpack').waitFor()
    expect(await page.getByText("Sauce Labs Backpack").isVisible()).toBeTruthy()
    await page.getByRole('button',{name:'Checkout'}).click()
    await page.getByPlaceholder('First Name').fill("Rithika")
    await page.getByPlaceholder('Last Name').fill("Satheesh")
    await page.getByPlaceholder('Zip/Postal Code').fill('670643')
    await page.getByRole('button',{name:'Continue'}).click()
    await page.getByText('Payment Information:').waitFor()
    expect(await(page.getByText("Item total: $29.99", {exact:true})).isVisible()).toBeTruthy()
    await page.getByRole('button',{name:'Finish'}).click()
    await expect(page.getByText("Thank you for your order!")).toBeVisible()
    //await page.pause()

})