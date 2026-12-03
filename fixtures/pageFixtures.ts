import {test as base ,expect} from '@playwright/test'

import { LaunchPage } from '../Pages/LaunchPage'

import { GiftCardPage } from '../Pages/GiftCardPage';
import { CliqCarePage } from '../Pages/CliqCarePage';
import { SearchDetailsPage } from '../Pages/SearchDetailsPage';
import { ShirtsPage } from  '../Pages/shirtsPage';


type Myfixture=
{
    launchPage : LaunchPage;
    giftCard : GiftCardPage;
    cliqCare : CliqCarePage;
    searchDetails : SearchDetailsPage;
    shirts: ShirtsPage;

};


export const  test = base.extend<Myfixture>
({
    launchPage: async ({ page }, use) => {

        

        await use(new LaunchPage(page));

    },

  


    giftCard : async({page},use) =>
    {
        
        await use(new GiftCardPage(page));
    },


    cliqCare : async({page},use) =>

        {
            await use(new  CliqCarePage(page));
        },


  

        searchDetails : async({page},use) =>
        {
            await use(new  SearchDetailsPage(page));
        },

        shirts : async ({page},use)=>
        {
            await use(new ShirtsPage(page));
        }



});

export { expect };