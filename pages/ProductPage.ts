import { Page } from "@playwright/test";
import{ProductPageLocator} from "../locators/ProductPageLocators";

export class ProductPage{

    constructor(private page:Page){
    }
    async menuMethod(){
        await this.page.locator(ProductPageLocator.openMenuButton).click;
        
    }

    async aboutMethod(){
    
        await this.page.click(ProductPageLocator.aboutButton);
    }
     async logOutMethod(){
        await this.page.locator(ProductPageLocator.logoutButton).click();
    }

    //Fetching the Product Names
    async getAllProductNames(){
        const pnames=await this.page.locator(ProductPageLocator.productNames)
        const allPnames=await pnames.allTextContents();
        for (const name of allPnames){
            console.log(name);
        }
    }

}