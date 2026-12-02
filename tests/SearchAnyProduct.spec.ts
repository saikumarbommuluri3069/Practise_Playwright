import { test, expect } from '../fixtures/pageFixtures';
import { readCSVFile } from '../utils/CSVReader';
import { searchData } from '../utils/TestDataType';

const searchDataRecords = readCSVFile<searchData>('SearchShopData.csv');



test.beforeEach ('Launching Tata CLiQ URL', async ({ page }) => {
    await page.goto('https://www.tatacliq.com/');
});

for(const data of searchDataRecords)
{
    test(`${data.TestCase}-${data.searchTerm}`, async({launchPage,searchDetails})=>
{
  
   await launchPage.clickNoThanks();
    await launchPage.searchProduct(data.searchTerm);
    
    console.log("search any product test");

    await searchDetails.verifySearchResult(data.searchTerm);


});
}




test.afterEach('screeshot', async({page}, testInfo)=>
{
    const screenshot = await page.screenshot(
        {
            animations:'disabled',
            fullPage : true,
        }
    );          

    await testInfo.attach(`${test.info().title}screenshot`,
    {
        body: screenshot,
        contentType:'image/png',
    })
});



