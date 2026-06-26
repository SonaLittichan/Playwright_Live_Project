export default class Order
{
    constructor(page)
    {
        this.page = page;
        this.product1 = page.getByText('Phones');
        this.pname1 = page.getByText('Nexus 6').first();
        this.addtocart = page.getByText('Add to cart');
        this.home = page.getByRole('link', { name: 'Home' });
        this.product2 = page.getByText('Monitors');
        this.pname2 = page.getByText('ASUS Full HD');
        this.addtocart1 = page.getByText('Add to cart');
        this.home = page.getByRole('link', { name: 'Home' });
        this.product3 = page.locator('#itemc').nth(1);
        this.pname3 = page.getByText('MacBook air');
        this.addtocart2 = page.getByText('Add to cart');
        this.home = page.getByRole('link', { name: 'Home' });
        this.cart = page.locator('#cartur');
        this.placeorder =page.getByRole('button', { name: 'Place Order' });
        this.name = page.locator('#name');
        this.country = page.locator('#country');
        this.city = page.locator('#city'); 
        this.card = page.locator('#card');
        this.month =page.locator('#month');
        this.year = page.locator('#year');
        this.pchase = page.getByText('Purchase');
        this.confirm =page.getByRole('button', {name:'ok'}).first();
        this.home = page.getByRole('link', { name: 'Home' });
        this.logoutButton = page.locator('#logout2');
    }
    async Finish (name,country,city,card,month,year)
    {
        await this.product1.click();
        await this.pname1.click();
        await this.addtocart.click();
        await this.home.click();
        await this.product2.click();
        await this.pname2.click();
        await this.addtocart1.click();
        await this.home.click();
        await this.product3.click();
        await this.pname3.click();
        await this.addtocart2.click();
        await this.home.click();
        await this.cart.click();
        await this.placeorder.click();
        await this.name.fill(name);
        await this.country.fill(country);
        await this.city.fill(city);
        await this.card.fill(card);
        await this.month.fill(month);
        await this.year.fill(year);
        await this.pchase.click();
        await this.confirm.click();
        //await this.page.waitForTimeout(2000);
        await this.page.goto('https://www.demoblaze.com/');
        //await this.home.click();
        await this.logoutButton.click();

    }
}