const { expect, test } = require("@playwright/test");
import Cart from "../pageObjects/Cart";
import Dashboard from "../pageObjects/Dashboard";
import Login from "../pageObjects/Login";
import POmanager from "../pageObjects/POmanager";
import ShippingDetails from "../pageObjects/ShippingDetails";
import Summary from "../pageObjects/Summary";
import { customTest } from "../util/testBase";
const testData= JSON.parse(JSON.stringify(require('../util/placeOrderTestData.json'))) // to get data from the util json file

test("Automation of shopping cart app using Page Object Model", async({page})=> {
    let pomanager=new POmanager(page)
    //let login= new Login(page)
    let login=pomanager.getLogin()
    await login.goto()
    await login.validLogin(testData.username,testData.password)
    //let dashboard= new Dashboard(page)
    let dashboard=pomanager.getDashboard()
    await dashboard.selectProduct(testData.product)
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
})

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