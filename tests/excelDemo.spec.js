const { expect, test } = require("@playwright/test");
const ExcelJS =require('exceljs')

test("Verify excel file upload", async({page})=> {
    await page.goto("https://selenium.qabible.in/index.php")
    await page.locator(".nav-item").nth(3).click()
    await page.getByRole('link',{name: 'Table Data Download'}).click() 
    const filePath="C:/Users/user/Downloads/Obsqura Testing.xlsx" 

    const [download]= await Promise.all([
        page.waitForEvent('download'),
        await page.getByRole('button',{name: 'Excel'}).click()
    ])
    
    await download.saveAs(filePath)

    async function writeExcelFile(filePath,searchValue,changeValue,change) {
        const workbook= new ExcelJS.Workbook()
        await workbook.xlsx.readFile(filePath)
        const worksheet= workbook.getWorksheet("Sheet1")
        const output= await readExcelFile(worksheet,searchValue)
        const cell= worksheet.getCell(output.row,output.col+change)
        cell.value=changeValue
        await workbook.xlsx.writeFile(filePath)
    }
    async function readExcelFile(worksheet,searchValue) {
        const output= {row: -1, col: -1}
        worksheet.eachRow((row,rownumber) =>{
            row.eachCell((cell,colnumber) =>{
               // console.log(cell.value)
               if(cell.value===searchValue){
                output.row=rownumber
                output.col=colnumber
                console.log(rownumber,colnumber)
               }
            })
        })
        return output
    }
    await writeExcelFile(filePath,"Ashton Cox","London",2)

    await page.goto("https://the-internet.herokuapp.com/upload") // 'https://the-internet.herokuapp.com/upload' use this url
    const [fileSelection]= await Promise.all([
        page.waitForEvent('filechooser'),
        await page.getByRole('button',{name:'Choose File', exact: true}).click()
    ])
    await fileSelection.setFiles(filePath)
    await page.getByRole('button',{name:'Upload'}).click()
    await expect(page.getByRole('heading',{name: 'File Uploaded!'})).toBeVisible()
    
   // await page.setInputFiles('input[type="file"]', filePath) 
    
   // await page.locator(".btn.social-button.border.btn.btn-outline-primary").first().click()
    //await page.getByPlaceholder("Email").fill("rithikasatheesh098@gmail.com")
    //await page.getByRole('button',{name:"Continue", exact:true}).click()
    //await waitForTimeout(60000)
   /* await page.getByLabel("First Name").fill("Rithika")
    await page.getByLabel("Last Name").fill("Satheesh Babu")
    await page.locator(".form-control").selectOption("Other")
    await page.getByRole('button',{name: 'Complete'}).click() */

   /* page.on('dialog',async dialog=> {     //for tiinyhost url
        await page.waitForTimeout(3000)
        await expect(page.locator(".success-box")).toHaveText('Success') 
        //await page.locator(".success-box img.exit").click()
    })

    await page.pause() */
}) 