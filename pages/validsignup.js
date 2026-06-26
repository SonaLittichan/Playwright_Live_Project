export default class validsignup
{
    constructor(page)
    {
        this.page = page;
        this.signupfield = page.locator('#signin2');
        this.usernameField =page.locator('#sign-username');
        this.passwordField =page.locator('#sign-password');
        this.signupButton = page.getByRole('button', { name: 'Sign up' });

    }
    async signup (username , password)
    {
        await this.signupfield.click();
        await this.usernameField.fill(username);
        await this.passwordField.fill(password);
        await this.signupButton.click();
    }
}