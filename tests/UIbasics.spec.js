const {test,expect} = require("@playwright/test");
const { parse } = require("node:path");
//test.describe.configure({mode:'parallel'})    //more than 1 worker works at a time
test.describe.configure({mode:'serial'})    // only 1 worker works at a time

test("First Playwright test", async function(){ //older method
    
})
test("Browser context playwright test", async({browser})=> {    //new method arrow function
    const context =await browser.newContext(); // created context object using browser
    const page=await context.newPage()  // created page object using context> opens a new page
    await page.goto("https://www.google.com")
    console.log(await page.title())

    await page.goto("https://www.saucedemo.com")
    await page.locator("#user-name").fill("standarduser") // CSS selector> id> use #
    await page.locator("#password").fill("secret_sauce")
    await page.locator("#login-button").click()

    console.log(await page.locator(".error-message-container.error").textContent()) //CSS selector> class> use .
    await expect(page.locator(".error-message-container.error")).toHaveText("Epic sadface: Username and password do not match any user in this service")
    await expect(page.locator(".error-message-container.error")).toContainText("Epic sadface")
    await page.locator("#user-name").fill("") // blanks the wrong value that's already entered before
    await page.locator("#user-name").fill("standard_user")
    await page.locator("#login-button").click()
    const cardTitle= await page.locator(".inventory_item_name ")
    console.log(await cardTitle.first().textContent()) // prints 1st item
    console.log(await cardTitle.nth(1).textContent()) // prints 2nd item
    const allTitles=await cardTitle.allTextContents()
    console.log(allTitles)
    //await page.pause()
})
//Page context
test("Page context playwright test", async({page})=> {
    await page.goto("https://www.google.com")
    console.log(await page.title())
    await expect(page).toHaveTitle("Google") // Assertion: checks condition
})

test("UI Controls", async({page}) => {
    await page.goto("https://selenium.qabible.in/index.php")
    await page.locator(".nav-link").nth(1).click()
    await page.locator(".list-group-item").nth(1).click()
    await page.locator("#gridCheck").check()
    await expect(page.locator("#gridCheck")).toBeChecked()
    expect(await page.locator("#gridCheck").isChecked()).toBeTruthy() 
    await expect(page.locator("#message-one")).toHaveText("Success - Check box is checked")
    await page.locator(".list-group-item").nth(2).click()
    await page.locator("#inlineRadio1").check()
    await page.locator("#inlineRadio22").check()
    await expect(page.locator("#inlineRadio22")).toBeChecked()
    expect(await page.locator("#inlineRadio22").isChecked()).toBeTruthy()   //await given inside bcoz .isChecked() is inside expect
    await page.locator("//a[normalize-space()='Select Input']").click()
    await page.locator("#single-input-field").selectOption("Red")
    await expect(page.locator("#single-input-field")).toHaveValue("Red")
    await expect(page.locator("#message-one")).toHaveText("Selected Color : Red")
    await page.locator("//a[normalize-space()='Form Submit']").click()
    await page.locator("#validationCustom01").fill("Rithika")
    await page.locator("#validationCustom02").fill('Satheesh')
    await page.locator("#validationCustomUsername").fill("Rithika satheesh")
    await page.locator("#validationCustom03").fill("India")
    await page.locator("#validationCustom04").fill("Kerala")
    await page.locator("#validationCustom05").fill("670643")
    await page.locator("#invalidCheck").check()
    await page.locator(".btn.btn-primary").click()
    await expect(page.locator("#message-one")).toHaveText("Form has been submitted successfully!")
    await page.locator(".list-group-item").nth(0).click()
    await page.locator("#single-input-field").fill("Hello World")
    await page.locator("#button-one").click()
    //await page.locator("//button[@id='button-one']") ////xpath of 'show message' button using id
    //await page.locator("//button[@class='btn.btn-primary']") //xpath of 'show message' button using class
    //await page.locator("//button[text()='Show Message']") //xpath of 'show message' button using button text
    await expect(page.locator("#message-one")).toHaveText("Your Message : Hello World")
    //await page.pause()
})
test("Child window and New tab", async({browser}) => {
    const context=await browser.newContext()
    const page=await context.newPage()
    await page.goto("https://www.google.com")
    const [childPage]=await Promise.all([
        context.waitForEvent('page'),
        page.evaluate(() => window.open("https://www.saucedemo.com"))
    ])
    const newTab=await context.newPage();
    await newTab.goto("https://www.github.com")
    console.log("Child window and new tab opened successfully")
    //await page.pause()
})

test("Special locators", async({page})=> {
    await page.goto("https://selenium.qabible.in/index.php")
   // await page.locator(".nav-link").nth(1).click()
   await page.getByRole('link',{name:'Input Form'}).click()
  //  await page.locator(".list-group-item").nth(1).click()
    await page.getByRole("link",{name:"Checkbox Demo"}).click()
    await page.getByLabel("Click on this check box").check()
    await page.locator(".list-group-item").nth(2).click()
    await page.getByLabel("45 to 60").check()
   // await page.locator("//a[normalize-space()='Select Input']").click()
    await page.getByRole("link",{name:"Select Input"}).click()
    await page.getByLabel("Select Color").selectOption("Red")
   // await page.locator("//a[normalize-space()='Form Submit']").click()
    await page.getByRole("link",{name:"Form Submit",exact: true}).click()
    await page.getByPlaceholder("First name").fill("Rithika")
    await page.getByPlaceholder("Last name").fill("SB")
    await page.getByPlaceholder("Username").fill("Rithika SB")
    await page.getByPlaceholder("City").fill("Kannur")
    await page.getByPlaceholder("State").fill("Kerala")
    await page.getByPlaceholder("Zip").fill("670643")
    await page.getByLabel("Agree to terms and conditions").check()
    await page.getByRole("button", {name:"Submit form"}).click()
    await page.getByRole("link", {name:"Simple Form Demo"}).click()
    await page.getByPlaceholder("Message").fill("Hello World")
    await page.getByRole('button',{name:'Show Message'}).click()
    await expect(page.getByText("Your Message : Hello World")).toBeVisible()
    //await page.pause()
})

//Calendar validation
const date=12
const month=11
test('Calendar validation', async({page})=> {
    await page.goto("https://selenium.qabible.in/index.php")
   // await page.locator(".nav-link").nth(2).click()
    await page.getByRole('link',{name:'Date Pickers'}).click()
    await page.getByRole('link',{name:'Bootstrap Date Picker'}).click()
    await page.locator("#single-input-field").click()
    await page.locator(".datepicker-days th.datepicker-switch").click()// th used bcoz since calendar is in table structure and its div class should be mentioned 1st &  th class 2nd with th. prefix
    await page.locator(".datepicker-months th.datepicker-switch").click()
    const targetYear= 1997
    while(true){
        const currentDecade= await page.locator(".datepicker-years th.datepicker-switch").textContent() // stores the year range (2020-2029)
        const startDecade= parseInt(currentDecade.split("-")[0]) //currentDecade (2020-2029) is split in the basis of "-", so we get 2 parts of it as array form, with 2020 in 0th index & 2029 in 1st index, its received as string so its parsed into integer
        if(targetYear>= startDecade && targetYear<= startDecade+9){
            break
        }
        await page.locator(".datepicker-years th.prev").click()
    }
    await page.getByText(targetYear.toString(), {exact: true}).click()
    await page.locator(".month").nth(month-1).click()
    await page.getByText(date.toString(), {exact: true}).click()
    //await page.pause()
})