export class EmployeeAdd {
    constructor(page) {
        this.page = page;
        this.addButton = page.getByRole("button", { name: " Add " });
        this.firstName = page.getByPlaceholder("First Name");
        this.middleName = page.getByPlaceholder("Middle Name");
        this.lastName = page.getByPlaceholder("Last Name");
        this.employeeId = page.locator("//label[text()='Employee Id']/parent::div/parent::div/div[2]/input");
        this.submitBtn = page.getByRole("button", { name: " Save " });
        this.toastMessage = page.locator(".oxd-toast");
        this.validationMsg = page.locator("//input[@name='firstName']/parent::div/following-sibling::span");
        this.errorMsg = page.locator(".oxd-input-field-error-message");
    }

    async openAddEmployeeForm() {
        await this.addButton.click();
    }

    async fillEmployeeDetails({ firstName, middleName, lastName, employeeId }) {

        if (firstName) await this.firstName.fill(firstName);
        if (middleName) await this.middleName.fill(middleName);
        if (lastName) await this.lastName.fill(lastName);
        if (employeeId) await this.employeeId.fill(employeeId);

    }
    async submitForm() {
        await this.submitBtn.click();
    }
    async getToastMessage() {
        await this.toastMessage.waitFor({ state: "visible", timeout: 3000 });
        return this.toastMessage;
    }
    async getValidationMessage() {
        await this.validationMsg.waitFor({ state: "visible", timeout: 3000 });
        return this.validationMsg;
    }
    async getErrorMessage() {
        await this.errorMsg.waitFor({ state: "visible", timeout: 3000 });
        return this.errorMsg;
    }

}