import  test  from "@playwright/test";
import validsignup from "../pages/validsignup.js";

test('@smoke Signup', async({page}) =>
{
await page.goto('https://www.demoblaze.com/');
//await page.locator('#signin2').click();  //click on sign up button
//await page.locator('#sign-username').fill('Elsa');   //file username
//await page.locator('#sign-password').fill('123');  // fill password
//await page.getByRole('button', { name: 'Sign up' }).first().click();
const signup1 = new validsignup(page);
await signup1.signup('Elsa4', '123');
await page.waitForTimeout(2000);

//await page.locator('#login2').click();
//await page.locator('#loginusername').fill('Elsa4');
//await page.locator('#loginpassword').fill('123');
//await page.getByRole('button', { name: 'Log in' }).click();
});


