export default class monitor
{
    constructor(page)
    {
        this.page = page;
        this.monitorssection = page.getByText('Monitors');
        this.apple24 = page.getByText('Apple monitor 24');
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
        
    }
    async monitors2 (name,country,city,card,month,year)
    {

        await this.monitorssection.click();
        await this.apple24.click();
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
        await this.page.goto('https://www.demoblaze.com/');
        //await this.home.click();

    }
}