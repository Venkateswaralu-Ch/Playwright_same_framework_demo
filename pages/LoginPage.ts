import {Page} from "@playwright/test"
import { LoginLocators } from "../locators/LoginLocators"
import { ProductPage } from "./ProductPage";

export class LoginPage{

    constructor(private page:Page){
       // new ProductPage(page);
    }
    //APPLICATION LOGIN
    async sauceLogin (username:string,password:string){
        await this.page.fill(LoginLocators.sauceUserName,username);
        await this.page.fill(LoginLocators.saucePassword,password);
        await this.page.click(LoginLocators.sauceLogin);
       // this.page.locator(LoginLocators.sauceUserName).fill(username);

    }
}