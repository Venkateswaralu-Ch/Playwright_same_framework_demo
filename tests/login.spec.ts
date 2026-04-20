import {test,expect} from "@playwright/test"
import { SAUCEURL,SAUCEUSERNAME,SAUCEPASSWORD } from "../utils/envConfig";
import { LoginPage } from "../pages/LoginPage";

test ('Login to Sauce Application',async({page})=>
    {

    //NAVIGATE TO THE PAGE
    await page.goto(SAUCEURL);

    //CREATING THE LOGINPAGE OBJECT 
    const loginpage= new LoginPage(page);
    await loginpage.sauceLogin(SAUCEUSERNAME,SAUCEPASSWORD);
    await expect(page,"URL").toHaveURL("https://www.saucedemo.com/inventory.html");

    
})

