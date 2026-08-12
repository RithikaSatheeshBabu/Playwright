class Summary{
    constructor(page){
        this.page=page
        this.summaryInfo=page.locator(".summary_info")
        this.subtotal=page.locator(".summary_subtotal_label")
        this.finish=page.locator("#finish")
    }
    async validateSummary(){
        await this.summaryInfo.waitFor()
        console.log(await this.subtotal.textContent())
    }
    async clickFinish(){
        await this.finish.click()
    }
}
module.exports=Summary