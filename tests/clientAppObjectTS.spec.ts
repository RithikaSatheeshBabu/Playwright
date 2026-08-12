import { expect, test } from "@playwright/test";
import { POmanager } from "../pageObjectsTS/POmanager"; 
import Cart from "../pageObjects/Cart";
import Dashboard from "../pageObjects/Dashboard";
import { customTest } from "../utilTS/testBase";
/* import Login from "../pageObjects/Login";
//import POmanager from "../pageObjects/POmanager";
import ShippingDetails from "../pageObjects/ShippingDetails";
import Summary from "../pageObjects/Summary"; */
//import { customTest } from "../util/testBase";
const testData= JSON.parse(JSON.stringify(require('../utilTS/placeOrderTestData.json'))) // to get data from the utilTS json file

for(const data of testData){

test(`Automation of shopping cart app using Page Object Model for purchase of ${data.product}`, async({page})=> {
    let pomanager=new POmanager(page)
    //let login= new Login(page)
    let login=pomanager.getLogin()
    await login.goto()
    await login.validLogin(data.username,data.password)
    //let dashboard= new Dashboard(page)
    let dashboard=pomanager.getDashboard()
    await dashboard.selectProduct(data.product)
    await dashboard.moveToCart()
    //let cart= new Cart(page)
    let cart=pomanager.getCart()
    await cart.validateItem()
    await cart.clickCheckout()
    //let details= new ShippingDetails(page)
    let details=pomanager.getShippingDetails()
    await details.enterDetails("Rithika","Satheesh","123456")
    await details.clickContinue()
    //let summary= new Summary(page)
    let summary=pomanager.getSummary()
    await summary.validateSummary()
    await summary.clickFinish()
    await expect(page.locator(".complete-header")).toHaveText("Thank you for your order!")
    //await page.pause()
})
}

    customTest("Customised test case", async({page,testDataForOrder})=> { // imports customTest from util
    let pomanager=new POmanager(page)
    //let login= new Login(page)
    let login=pomanager.getLogin()
    await login.goto()
    await login.validLogin(testDataForOrder.username,testDataForOrder.password)
    //let dashboard= new Dashboard(page)
    let dashboard=pomanager.getDashboard()
    await dashboard.selectProduct(testDataForOrder.product)
    await dashboard.moveToCart()
    //let cart= new Cart(page)
    let cart=pomanager.getCart()
    await cart.validateItem()
    await cart.clickCheckout()
})   