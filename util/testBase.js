const base= require("@playwright/test")
exports.customTest=base.test.extend({   //sub class of test, customTest is like a variable name we can give any name
    testDataForOrder:{  //testDataForOrder is a fixture
        username: "standard_user",
        password: "secret_sauce",
        product: "Sauce Labs Backpack"
    }
})