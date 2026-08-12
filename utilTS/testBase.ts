import {test as basetest} from "@playwright/test"
interface Testdatafororder{
    username: string;
    password: string;
    product: string;
}
export const customTest=basetest.extend<{testDataForOrder:Testdatafororder}>({   //sub class of test, customTest is like a variable name we can give any name
    testDataForOrder:{  //testDataForOrder is a fixture
        username: "standard_user",
        password: "secret_sauce",
        product: "Sauce Labs Backpack"
    }
})