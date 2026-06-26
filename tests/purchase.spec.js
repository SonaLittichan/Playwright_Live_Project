import  test  from "@playwright/test";
import validlogin from "../pages/validlogin.js"
import credentials from "../utils/credentials.json"
import purchasing from "../pages/purchase.js";
import monitor from "../pages/monitors.js";
import laptop from "../pages/laptops.js";
import Order from "../pages/allproducts.js";
import constant from "../constants/constant.js";

test.beforeEach(async ({page}) =>
{ 
await page.goto(constant.BASE_URL); 
});
test('Purchase multiple products ', async({page}) =>
{
//await page.goto('https://www.demoblaze.com/');     
const login1 = new validlogin(page);
await login1.login(credentials.username, credentials.password);
//await page.pause();
//await page.waitForTimeout(2000);
//await page.locator('#cat').click();
//await page.getByText('Phones').click();
//await page.locator('.hrefch').first().click();
//const dialogPromise = page.waitForEvent('dialog');
//await page.getByText('Add to cart').click();
//const dialog = await dialogPromise;
//await dialog.accept();
//await page.getByRole('link', { name: 'Home' }).click();
//await page.locator('.hrefch').nth(1).click();
//await page.getByText('Add to cart').click();
const purchasemultiple = new purchasing(page);
await purchasemultiple.purchase("Ann" ,"India","Kochi" ,"1234","June" , "2026");
//await page.locator('#cartur').click();
//await page.getByRole('button', { name: 'Place Order' }).click();
//await page.locator('#name').fill('Ann');
//await page.locator('#country').fill('Inida');
//await page.locator('#city').fill('Kochi');
//await page.locator('#card').fill('1234');
//await page.locator('#month').fill('June');
//await page.locator('#year').fill('2026');
//await page.getByText('Purchase').click();
//await page.locator('.btn btn-secondary').first().click();
const monitors1 = new monitor(page);
await monitors1.monitors2("Abel" , "Duabi" ,"Sham" ,"235" , "July" , "2026");
//await page.getByRole('button', {name:'ok'}).first().click();
//await page.getByText('Monitors').click();
//await page.getByText('Apple monitor 24').click();
//await page.getByText('Add to cart').click();
//await page.locator('#cartur').click();
//await page.getByRole('button', { name: 'Place Order' }).click();
//await page.locator('#name').fill('Ann');
//await page.locator('#country').fill('Inida');
//await page.locator('#city').fill('Kochi');
//await page.locator('#card').fill('1234');
//await page.locator('#month').fill('June');
//await page.locator('#year').fill('2026');
//await page.getByText('Purchase').click();
const laptop1 = new laptop(page);
await laptop1.lap("Ham" , "Du" ,"Sh" ,"23" , "July" , "2026");
//await page.locator('#itemc').nth(1).click();
//await page.getByText('Sony vaio i5').click();
//await page.getByText('Add to cart').click();
//await page.locator('#cartur').click();
//await page.getByRole('button', { name: 'Place Order' }).click();
//await page.locator('#name').fill('Ann');
//await page.locator('#country').fill('Inida');
//await page.locator('#city').fill('Kochi');
//await page.locator('#card').fill('1234');
//await page.locator('#month').fill('June');
//await page.locator('#year').fill('2026');
//await page.getByText('Purchase').click();
//await page.locator('.confirm btn btn-lg btn-primary').click();

const AllProducts = new Order(page);
await AllProducts.Finish("TT" , "Dj" ,"Shd" ,"234" , "July" , "2026")
});
