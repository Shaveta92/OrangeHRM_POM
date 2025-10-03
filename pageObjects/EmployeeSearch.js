export class EmployeeSearch {
    constructor(page) {
        this.page = page;
        this.employeeId = page.locator("//label[text()='Employee Id']/parent::div/parent::div/div[2]/input");
        this.employeeName = page.locator("//label[text()='Employee Name']/parent::div/following-sibling::div//input");
        this.employeeStatus =page.locator("//label[text()='Employment Status']/parent::div/following-sibling::div/div/div");
        this.include=page.locator("//label[text()='Include']/parent::div/following-sibling::div/div/div");
        this.searchBtn = page.getByRole("button", { name: " Search " });
        this.resultSummary = page.locator(".orangehrm-horizontal-padding span");
        this.resultRows = page.locator(".oxd-table-card");
    }
    // await page.locator("//label[text()='Employee Id']/parent::div/parent::div/div[2]/input").fill("12345");




    async fillEmployeeSearchInformation({ employeeName, employeeId, employeeStatus,include}) {
        if (employeeName) await this.employeeName.fill(employeeName);
        if (employeeId) await this.employeeId.fill(employeeId);
        if (employeeStatus) {
            //await this.page.pause();

            await this.employeeStatus.click();
            await this.getEmployeeStatusOption(employeeStatus).click();
            //this.page.locator('.oxd-select-dropdown [role="option"]', { hasText:employeeStatus});
            
        }
                if (include) {
            //await this.page.pause();

            await this.include.click();
            await this.getEmployeeIncludeOption(include).click();
            //this.page.locator('.oxd-select-dropdown [role="option"]', { hasText:employeeStatus});
            
        }
    }

     getEmployeeStatusOption(optionName)
    {
       return  this.page.getByRole('option', { name: optionName });

    }
     getEmployeeIncludeOption(optionName)
    {
       return  this.page.getByRole('option', { name: optionName });

    }


    async searchEmployee() {
      //  await this.page.pause();
        //await this.employeeId.fill(id);
        await this.searchBtn.click();

        await this.resultSummary.waitFor({state:'visible',timeout :6000});
    }

    getResultsRows() {
        return this.resultRows;
    }

    searchResultVerify() {
        return this.resultSummary;
    }



}