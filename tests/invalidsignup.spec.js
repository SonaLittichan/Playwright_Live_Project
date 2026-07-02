import  {test, expect} from "@playwright/test";
import validsignup from "../pages/validsignup.js";


test('@smoke Signup', async({page}) =>
{
await page.goto('https://www.demoblaze.com/');
//await page.locator('#signin2').click();  //click on sign up button
//await page.locator('#sign-username').fill('Elsa');   //file username
//await page.locator('#sign-password').fill('123');  // fill password
//await page.getByRole('button', { name: 'Sign up' }).first().click();
await page.getByRole('button', { name: 'Close' }).nth(0).click;
const signup1 = new validsignup(page);
await signup1.signup('Elsa4', '1234');
await page.waitForTimeout(2000);
await expect(page).toHaveURL('https://www.demoblaze.com/');
await page.pause();
});