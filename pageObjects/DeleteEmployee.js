export class DeleteEmployee {
    constructor(page) {
        this.page = page;
        this.employeeId = page.locator("//label[text()='Employee Id']/parent::div/parent::div/div[2]/input");
        this.searchBtn = page.getByRole("button", { name: " Search " });
        this.recordSummary = page.locator(".orangehrm-horizontal-padding span");
        this.recordSelection = page.locator(".oxd-table-cell-actions button");
        this.deleteBtn = page.getByRole("button", { name: ' Yes, Delete ' });



    }

    async searchEmployee(id) {
        //  const pimObj = new PIM(page);
        //await pimObj.goToPIM();
        await this.employeeId.fill(id);
        await this.searchBtn.click();
    }

    async delete() {
        if (await this.recordSelection.nth(1).isVisible()) {
            await this.recordSelection.nth(1).click();
            await this.deleteBtn.click();
            return true;
        }
        else{
            return false;
        }
    }

    //  await page.getByRole("button",{name : ' No, Cancel '}).click();
    returnRecordSummary() {
        return this.recordSummary;

    }

}
