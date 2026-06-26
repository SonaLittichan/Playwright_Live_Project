export default class validlogin
{
    constructor(page)
    {
        this.page = page;
        this.loginfield = page.locator('#login2');
        this.usernameField =page.locator('#loginusername');
        this.passwordField =page.locator('#loginpassword');
        this.loginButton = page.getByRole('button', { name: 'Log in' });

    }
    async login (username , password)
    {
        await this.loginfield.click();
        await this.usernameField.fill(username);
        await this.passwordField.fill(password);
        await this.loginButton.click();
    }
}