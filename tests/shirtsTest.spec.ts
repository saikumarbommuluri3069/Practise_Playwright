import {test,expect } from '../fixtures/pageFixtures';



test.beforeEach ('Launching Tata CLiQ URL', async ({ page }) => {
    await page.goto('https://www.tatacliq.com/');
});

test.skip(({browserName})=> browserName !=='firefox','webkit' )
{
    test.describe('Verify Search Functionality', () => {

test('verify checkbox functionalit in shirts page', async({launchPage,shirts})=>
{

    await launchPage.clickNoThanks();
    await launchPage.clickShirtMenLink();
    await shirts.clickShirtsCheckBox();

});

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

