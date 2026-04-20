import { test, expect } from "@playwright/test";
import { LoginLocators } from "../locators/LoginLocators";
import { LoginPage } from "../pages/LoginPage";
import { ProductPageLocator } from "../locators/ProductPageLocators";
import { ProductPage } from "../pages/ProductPage";
import { SAUCEURL,SAUCEUSERNAME,SAUCEPASSWORD } from "../utils/envConfig";
test.describe("Product page Validation", () => {
    test.setTimeout(60000);
    //const loginPage=new LoginPage(page);
    let loginpage:LoginPage;
    let productPage: ProductPage;
    
    

    test.beforeEach(async ({ page }) => {
        loginpage= new LoginPage(page);
        productPage = new ProductPage(page);
        //NAVIGATE TO THE PAGE
        await page.goto(SAUCEURL);
        //CREATING THE LOGINPAGE OBJECT 
        //loginpage= new LoginPage(page);
        await loginpage.sauceLogin(SAUCEUSERNAME,SAUCEPASSWORD);
        await expect(page,"URL").toHaveURL("https://www.saucedemo.com/inventory.html");
        
    })

    test('Login to Sauce Application',async({page})=>
        {
    
        //NAVIGATE TO THE PAGE
        await page.goto(SAUCEURL);
        //CREATING THE LOGINPAGE OBJECT 
        //loginpage= new LoginPage(page);
        await loginpage.sauceLogin(SAUCEUSERNAME,SAUCEPASSWORD);
        await expect(page,"URL").toHaveURL("https://www.saucedemo.com/inventory.html");
        //productPage = new ProductPage(page);
        
    })
    test.only('Validate product Names',async({page})=>{
        await productPage.getAllProductNames();
    })

})