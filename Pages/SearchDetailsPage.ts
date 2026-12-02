
import {Page,expect,Locator} from '@playwright/test';



export class SearchDetailsPage
{
    readonly page: Page;
    readonly SearchResult: Locator;

    constructor(page:Page)
    {
        this.page = page;
        this.SearchResult = page.locator(".Plp__plpHeading")
    }  
    
    
    async verifySearchResult(expectedSearchTerm : string)
    {  
        await this.page.waitForLoadState('domcontentloaded')

        await expect(this.SearchResult).toContainText(
            new RegExp(expectedSearchTerm, 'i'));
        console.log(await this.SearchResult.textContent());
        console.log("search result verified");

    }

};