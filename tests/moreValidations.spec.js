const { expect,test } = require("@playwright/test");

test('Pop-up validation', async({page})=> {
    await page.goto("https://www.saucedemo.com")
    await expect(page.locator(".error-message-container.error")).toBeHidden()
    await page.locator("#login-button").click()
    await expect(page.locator(".error-message-container.error")).toBeVisible()
    await page.goto("https://selenium.qabible.in/index.php")
    await page.getByRole('link',{name:'Alerts and Modals'}).click()
    await page.getByRole('link',{name:'Javascript Alert'}).click()
    page.on('dialog',async dialog=> {
        await page.waitForTimeout(3000)
        await dialog.accept() // accept() to click on ok button, dismiss() to click cancel
        //await dialog.dismiss()
    })
    await page.locator(".btn.btn-warning").click()
    await expect(page.locator("#confirm-demo")).toHaveText("You pressed OK!")
    await page.getByRole('link',{name:'Others'}).hover()
    await page.goto("https://demoqa.com/frames")
    const framePage= page.frameLocator("#frame1")
    console.log(await framePage.locator("#sampleHeading").textContent())
    await expect(framePage.locator("#sampleHeading")).toHaveText("This is a sample page")
    //await page.pause()
})

test('Visual comparison', async({page})=> {
    await page.goto("https://www.saucedemo.com/")
    expect(await page.screenshot()).toMatchSnapshot('saucedemo.png')
})
test('Screenshots', async({page})=> {
    await page.goto("https://www.saucedemo.com/")
    await expect(page.locator(".error-message-container.error")).toBeHidden()
    await page.locator("#login-button").click()
    await expect(page.locator(".error-message-container.error")).toBeVisible()
    await page.locator(".error-message-container.error").screenshot({path:'error.png'}) //takes screensho of the particular element who's locator is mentioned
    await page.screenshot({path:'error1.png'}) //takes screenshot of whole page
    //await page.pause()
})