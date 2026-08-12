const { expect, test } = require("@playwright/test");
const { request } = require("node:http");

test("@api Get request - fetch users", async({request})=> {
    const response= await request.get("https://jsonplaceholder.typicode.com/users") //response is stored in the variable
    expect(await response.ok()).toBeTruthy()
    const body= await response.json() //response is converted to json format and is stored in the variable
    expect(body.length).toBeGreaterThan(0)
    console.log(body[0].name)// prints the name of 1st item in the 
    console.log(body)
})
test('@api Post request - Create user', async({request})=> {
    const response= await request.post("https://jsonplaceholder.typicode.com/users", {
        data:{
            name:'John Doe',
            email: 'john@gmail.com',
            username: 'John123'
        }
    })
    expect (response.status()).toBe(201)
    const responseBody= await response.json()
    expect(responseBody.name).toBe('John Doe')
})