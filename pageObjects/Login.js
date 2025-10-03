export class Login{
 constructor(page)
 {
 this.page=page;
 this.username=page.locator("[name='username']");
 //page.getByPlaceholder("Username");
 this.password=page.locator("[name='password']");
 //page.getByPlaceholder("Password");
 this.login=page.locator("[type='submit']");
 //page.getByRole("button",{name: " Login "})
 this.error=page.locator("text=Invalid credentials");
 this.dashboardLink=page.getByRole('link',{ name:'Dashboard'});

 }

async loginFunc(username,password)
{
await this.username.fill(username);
await this.password.fill(password);
await this.login.click();
//await this.page.pause();
}

async goToLoginPage()
{
await this.page.goto("https://opensource-demo.orangehrmlive.com/");
}
 getErrorMessage()
{
     return this.error;
}

 getDashboard()
{
    return this.dashboardLink;
}
}