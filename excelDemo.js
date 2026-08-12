const ExcelJS =require('exceljs')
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
writeExcelFile("C:/Users/user/Downloads/Obsqura Testing.xlsx","Angelica Ramos","New York",2)
