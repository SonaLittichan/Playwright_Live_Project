export default class purchasing
{
    constructor(page)
    {
        this.page = page;
        this.phonesection =page.getByText('Phones');
        this.samsungs6 =page.locator('.hrefch').first();
        this.addtocart = page.getByText('Add to cart');
        this.home1 = page.getByRole('link', { name: 'Home' });
        this.nokia1520 = page.locator('.hrefch').nth(1);
        this.addtocart1 = page.getByText('Add to cart');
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
    async purchase (name,country,city,card,month,year)
    {
        this.page.on('dialog', async dialog => 
    {
        await dialog.accept();
    });
        await this.phonesection.click();
        await this.samsungs6.click();
        await this.addtocart.click();
        await this.home1.click();
        await this.nokia1520.click();
        await this.addtocart1.click();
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