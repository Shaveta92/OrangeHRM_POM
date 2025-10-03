import { test, expect } from '@playwright/test'
import { Login } from '../pageObjects/Login';
import { PIM } from '../pageObjects/PIM';
import { EmployeeAdd } from '../pageObjects/EmployeeAdd';
import { EmployeeSearch } from '../pageObjects/EmployeeSearch';
import { DeleteEmployee } from '../pageObjects/DeleteEmployee';
let loginObj;

test.describe('OrangeHRM Login Test', () => {
    test("Valid Login", async ({ page }) => {
        const username = "Admin";
        const password = "admin123";
        loginObj = new Login(page);
        await loginObj.goToLoginPage();
        await loginObj.loginFunc(username, password);
        await expect(loginObj.getDashboard()).toBeVisible();
    })

    test("Invalid Login", async ({ page }) => {
        const username = "Admincds";
        const password = "admin1sdfsd";
        loginObj = new Login(page);
        await loginObj.goToLoginPage();
        await loginObj.loginFunc(username, password);
        await expect(loginObj.getErrorMessage()).toBeVisible();
    })

});
test.describe('OrangeHRM Module Test', () => {
    test.beforeEach(async ({ page }) => {
        test.setTimeout(80000);
        loginObj = new Login(page);
        await loginObj.goToLoginPage();
        const username = "Admin";
        const password = "admin123";
        await loginObj.loginFunc(username, password);
        //await expect(loginObj.getDashboard()).toBeVisible();
        const pimObj = new PIM(page);
        await pimObj.goToPIM();
        await expect(pimObj.confirmPimPage()).toBeVisible();

    });

    test("PIM Module", async ({ page }) => {
        const pimObj = new PIM(page);
        await pimObj.goToPIM();
        await expect(pimObj.confirmPimPage()).toBeVisible();

    })
    test("Succesful employee creation", async ({ page }) => {
        const employee = new EmployeeAdd(page);
        await employee.openAddEmployeeForm();
        const toastMsg = await employee.fillEmployeeDetails({
            firstName: "Harish",
            middleName: "Shaveta",
            lastName: "Arora"
        });
        await employee.submitForm();
        await expect(await employee.getToastMessage()).toContainText("Successfully Saved");

    });
    test("Mandatory Field validation In employee creation", async ({ page }) => {
        const employee = new EmployeeAdd(page);
        await employee.openAddEmployeeForm();
        await employee.submitForm();
        await expect(await employee.getValidationMessage()).toContainText("Required");
    });

    test("Duplicate Id error In employee creation", async ({ page }) => {

        const employee = new EmployeeAdd(page);
        await employee.openAddEmployeeForm();
        await employee.fillEmployeeDetails({ employeeId: "0312" });
        await expect(await employee.getErrorMessage()).toHaveText("Employee Id already exists");
    });
    test.only("Search Employee", async ({ page }) => {
        const id = "0392";
        const employeeSearch = new EmployeeSearch(page);
        await employeeSearch.fillEmployeeSearchInformation(
            {
                // employeeName:"Russel",
               // employeeId: "12344",
                employeeStatus: "Full-Time Permanent",
                include: "Current Employees Only"
            }
        ); 
        await employeeSearch.searchEmployee();
        await page.waitForLoadState('networkidle');
        const rows = employeeSearch.getResultsRows();
        const rowCount = await rows.count();
        const resultText = await employeeSearch.searchResultVerify().textContent();
        console.log("rows count is " + rowCount);
        console.log("Employee Record search result is " + resultText);
        if (rowCount >= 1) {
            await expect(page.getByText("No Records Found").first()).toHaveCount(0); // if record exists
            await expect(employeeSearch.searchResultVerify()).not.toHaveText("No Records Found");
            console.log("Search is working");
        }
        else {
            await expect(employeeSearch.searchResultVerify()).toHaveText("No Records Found");
            console.log("Either Employee with that id does not exist or Search is not working");
        }

    })



    test("delete Employee", async ({ page }) => {
        //  const pimObj = new PIM(page);
        // await pimObj.goToPIM();

        const deleteObject = new DeleteEmployee(page);
        const id = "0373";
        await deleteObject.searchEmployee(id);
        //here I am assuming User with this id already exists
        await expect(deleteObject.returnRecordSummary())
            .not.toHaveText("No Records Found");
        await page.pause();
        const isDeleted = await deleteObject.delete();
        console.log("Isdeleted: " + isDeleted);
        if (isDeleted) {
            await expect(deleteObject.returnRecordSummary()).toContainText("Record");
            await expect(deleteObject.returnRecordSummary()).toHaveText("No Records Found");
        }
        else {
            console.log("record cant be deleted");
        }

    })

    test("Edit Employee", async ({ page }) => {

        await page.locator("//label[text()='Employee Id']/parent::div/parent::div/div[2]/input").fill("0360");
        await page.getByRole("button", { name: " Search " }).click();
        await expect(page.locator(".orangehrm-horizontal-padding span"))
            .not.toHaveText("No Records Found");
        await page.locator(".oxd-table-cell-actions button").nth(0).click();
        await page.getByPlaceholder("Last Name").fill("Arora");
        await page.locator(".oxd-form button").nth(0).click();
        //await expect(page.locator(".orangehrm-horizontal-padding span")).toContainText("Record");
        //await expect(page.locator(".orangehrm-horizontal-padding span")).toHaveText("No Records Found");
        //  await page.getByRole("button",{name : ' No, Cancel '}).click();

    })



});
