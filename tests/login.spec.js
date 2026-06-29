import { test, expect }  from "@playwright/test";
import validlogin from "../pages/validlogin.js"
import parametrised from "../utils/parametrised.json";
import credentials from "../utils/credentials.json";

test('@smoke Login sucess', async({page}) =>
{
await page.goto('https://www.demoblaze.com/');
//await page.locator('#login2').click();
//await page.locator('#loginusername').fill('Elsa4');
//await page.locator('#loginpassword').fill('123');
//await page.getByRole('button', { name: 'Log in' }).click();
const login1 = new validlogin(page);
await login1.login(credentials.username, credentials.password);
await page.waitForTimeout(2000);
await expect(page).toHaveURL('https://www.demoblaze.com/');  
});


for(const data of parametrised)
{
test(`login with ${data.username} and ${data.password}`, async ({ page }) => // dynamic title (given in tilted) for each test case
{
await page.goto('https://www.demoblaze.com/');
//await page.locator('#login2').click();
//await page.locator('#loginusername').fill('Elsa4');
//await page.locator('#loginpassword').fill('123');
//await page.getByRole('button', { name: 'Log in' }).click();
const login1 = new validlogin(page);

await login1.login("data.username","data.password");
await page.waitForTimeout(2000);
await expect(page).toHaveURL('https://www.demoblaze.com/'); // assert that the url is correct when we does in three times
});
}