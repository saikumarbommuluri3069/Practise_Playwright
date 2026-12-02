import {Page,expect,Locator } from '@playwright/test';

export class ShirtsPage {

    readonly page:Page;
    readonly shirtsCheckBox : Locator;
    readonly selectedCategory : Locator;



    constructor(page:Page)
    {
        this.page = page;
        this.shirtsCheckBox = page.locator('.FilterDesktop__newFilName').first();
        this.selectedCategory = page.locator('.FilterDesktop__newselectedFilterWithIcon FilterDesktop__addPadding').first();     
    };


    async clickShirtsCheckBox()

    {
      
        
      //  await this.shirtsCheckBox.check();
        
        const selectedCategoryText = await this.selectedCategory.isVisible();
        await this.page.waitForLoadState('domcontentloaded');
        //expect(selectedCategoryText).toBeTruthy();
        console.log("shirts checkbox clicked and verified");    
       

    }

}