export class PIM{
constructor(page)
{
this.page=page;
this.pimLink=page.getByRole("link", { name: "PIM" });
this.employeeLink=page.getByRole("link",{name : "Employee List"});
this.titleCheck=page.locator(".oxd-topbar-header-title span h6");
}

async goToPIM()
{
await this.pimLink.click();
}
 confirmPimPage()
{
    return this.titleCheck;
}

}