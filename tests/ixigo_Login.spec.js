// //by using pom
///*
//for all test case running merging updated code

const { test } = require('@playwright/test');

const HomePage = require('../pages/HomePage');
const SearchResultPage = require('../pages/SearchResultPage');
const TravellerDetailsPage = require('../pages/TravellerDetailsPage');
const SeatSelectionPage = require('../pages/SeatSelectionPage');
const { popupHandler } = require('../utils/popupHandler');

test.describe.configure({ mode: 'serial' });

test('Flight page', async ({ browser }) => {

    test.setTimeout(180000);

    const context = await browser.newContext({
        storageState: 'state.json'
    });

    const page = await context.newPage();

    const home = new HomePage(page);
    const search = new SearchResultPage(page);
    const traveller = new TravellerDetailsPage(page);
    const seat = new SeatSelectionPage(page);

    await home.launchUrl();

    const popup = new popupHandler(page);
    await popup.HandleOfferPopup();

    await home.verifyHomePage();

    await home.selectCities('Bangalore', 'Chennai');
    await home.selectDate();
    await home.selectTraveller();
    await home.searchFlight();

    await search.selectCheapestFlight();
    await search.clickBookButton();

    await traveller.selectTraveller();
    await traveller.selectAssured();

    await traveller.fillContactDetails(
        '600027',
        '23, Meenambakkam',
        'Raja02@gmail.com'
    );

    await traveller.clickContinue();

    await seat.selectSeat();
    await seat.selectSecondFlightSeat();
    await seat.nextFlightButton();

    await context.close();
});

test('Invalid Email Validation', async ({ browser }) => {

    const context = await browser.newContext({
        storageState: 'state.json'
    });

    const page = await context.newPage();

    const home = new HomePage(page);
    const search = new SearchResultPage(page);
    const traveller = new TravellerDetailsPage(page);

    await home.launchUrl();

    const popup = new popupHandler(page);
    await popup.HandleOfferPopup();

    await home.selectCities('Bangalore', 'Chennai');
    await home.selectDate();
    await home.selectTraveller();
    await home.searchFlight();

    await search.selectCheapestFlight();
    await search.clickBookButton();

    await traveller.selectTraveller();
    await traveller.selectAssured();

    await traveller.fillContactDetails(
        '600027',
        '23, Meenambakkam',
        'Raja02gmail.com'
    );

    await traveller.clickContinue();
    await traveller.verifyInvalidEmail();

    await context.close();
});

test('Invalid Pincode Validation', async ({ browser }) => {

    const context = await browser.newContext({
        storageState: 'state.json'
    });

    const page = await context.newPage();

    const home = new HomePage(page);
    const search = new SearchResultPage(page);
    const traveller = new TravellerDetailsPage(page);

    await home.launchUrl();

    const popup = new popupHandler(page);
    await popup.HandleOfferPopup();

    await home.selectCities('Bangalore', 'Chennai');
    await home.selectDate();
    await home.selectTraveller();
    await home.searchFlight();

    await search.selectCheapestFlight();
    await search.clickBookButton();

    await traveller.selectTraveller();
    await traveller.selectAssured();

    await traveller.fillContactDetails(
        '123',
        '23, Meenambakkam',
        'test@gmail.com'
    );

    await traveller.clickContinue();
    await traveller.verifyInvalidPincode();

    await context.close();
});

test('Children Age is more than 12', async ({ browser }) => {

     test.setTimeout(120000);

    const context = await browser.newContext({
        storageState: 'state.json'
    });

    const page = await context.newPage();

    const home = new HomePage(page);
    const search = new SearchResultPage(page);
    const traveller = new TravellerDetailsPage(page);

    await home.launchUrl();

    const popup = new popupHandler(page);
    await popup.HandleOfferPopup();

    await home.verifyHomePage();

    await home.selectCities('Bangalore', 'Chennai');
    await home.selectDate();
    await home.selectTravellerWithChild();
    await home.searchFlight();

    await search.selectCheapestFlight();
    await search.clickBookButton();

    await traveller.selectTraveller();
    await traveller.selectAssured();

    await traveller.fillContactDetails(
        '600027',
        '23, Meenambakkam',
        'Raja02@gmail.com'
    );
    //await page.pause()
    await page.locator('div').filter({ hasText: /^Child 1$/ }).nth(2).click();
    await traveller.enterChildDetails();
    await traveller.enterInvalidChildDOB();

    await traveller.clickContinue();

    await traveller.verifyChildAgeValidation();

    await context.close();
});


//*/





















// for all test case that children age above 12 not running

// const { test } = require('@playwright/test');

// const HomePage = require('../pages/HomePage');
// const SearchResultPage = require('../pages/SearchResultPage');
// const TravellerDetailsPage = require('../pages/TravellerDetailsPage');
// const SeatSelectionPage = require('../pages/SeatSelectionPage');
// const { popupHandler } = require('../utils/popupHandler');

// test.describe.configure({ mode: 'serial' });

// test.beforeEach(async ({ browser }, testInfo) => {

//     const context = await browser.newContext({
//         storageState: 'state.json'
//     });

//     const page = await context.newPage();

//     testInfo.context = context;
//     testInfo.page = page;
// });

 
// test('Flight page', async ({ browser }) => {

//     test.setTimeout(120000);

//     const context = await browser.newContext({
//         storageState: 'state.json'
//     });

//     const page = await context.newPage();

//     const home = new HomePage(page);
//     const search = new SearchResultPage(page);
//     const traveller = new TravellerDetailsPage(page);
//     const seat = new SeatSelectionPage(page);

//     await home.launchUrl();

//     const popup = new popupHandler(page);
//     await popup.HandleOfferPopup();

//     await home.verifyHomePage();

//     await home.selectCities(
//         'Bangalore',
//         'Chennai'
//     );

//     await home.selectDate();

//     await home.selectTraveller();

//     await home.searchFlight();

//     await search.selectCheapestFlight();

//     await search.clickBookButton();

//     await traveller.selectTraveller();

//     await traveller.selectAssured();

//     await traveller.fillContactDetails(
//         '600027',
//         '23, Meenambakkam',
//         'Raja02@gmail.com'
//     );

//     await traveller.clickContinue();

//     await seat.selectSeat();

//     await seat.selectSecondFlightSeat();

//     await seat.nextFlightButton();
//     await page.waitForTimeout(3000);

// });


// test('Invalid Email Validation', async ({ browser }) => {

//     test.setTimeout(120000);

//     const context = await browser.newContext({
//         storageState: 'state.json'
//     });

//     const page = await context.newPage();

//     const home = new HomePage(page);
//     const search = new SearchResultPage(page);
//     const traveller = new TravellerDetailsPage(page);

//     await home.launchUrl();

//     const popup = new popupHandler(page);
//     await popup.HandleOfferPopup();

//     await home.selectCities(
//         'Bangalore',
//         'Chennai'
//     );

//     await home.selectDate();

//     await home.selectTraveller();

//     await home.searchFlight();

//     await search.selectCheapestFlight();

//     await search.clickBookButton();

//     await traveller.selectTraveller();

//     await traveller.selectAssured();

//     await traveller.fillContactDetails(
//         '600027',
//         '23, Meenambakkam',
//         'Raja02gmail.com'
//     );

//     await traveller.clickContinue();

//     await traveller.verifyInvalidEmail();
//     await page.waitForTimeout(3000);
// });


// test('Invalid Pincode Validation', async ({ browser }) => {

//     test.setTimeout(120000);

//     const context = await browser.newContext({
//         storageState: 'state.json'
//     });

//     const page = await context.newPage();

//     const home = new HomePage(page);
//     const search = new SearchResultPage(page);
//     const traveller = new TravellerDetailsPage(page);

//     await home.launchUrl();

//     const popup = new popupHandler(page);
//     await popup.HandleOfferPopup();

//     await home.selectCities(
//         'Bangalore',
//         'Chennai'
//     );

//     await home.selectDate();

//     await home.selectTraveller();

//     await home.searchFlight();

//     await search.selectCheapestFlight();

//     await search.clickBookButton();

//     await traveller.selectTraveller();

//     await traveller.selectAssured();

//     await traveller.fillContactDetails(
//         '123',
//         '23, Meenambakkam',
//         'test@gmail.com'
//     );

//     await traveller.clickContinue();

//     await traveller.verifyInvalidPincode();
//     await page.waitForTimeout(3000);
// });

// test('Children Age is more than 12', async ({ browser }) => {

//     test.setTimeout(120000);


//     const context = await browser.newContext({
//         storageState: 'state.json'
//     });

//     const page = await context.newPage();

//     const home = new HomePage(page);
//     const search = new SearchResultPage(page);
//     const traveller = new TravellerDetailsPage(page);

//     await home.launchUrl();

//     const popup = new popupHandler(page);
//     await popup.HandleOfferPopup();

//     await home.selectCities(
//         'Bangalore',
//         'Chennai'
//     );

//     await home.selectDate();

//     await home.selectTravellerWithChild(); // create method in HomePage

//     await home.searchFlight();

//     await search.selectCheapestFlight();

//     await search.clickBookButton();

//     await traveller.selectTraveller();

//     await traveller.selectAssured();

//     await traveller.fillContactDetails(
//         '600027',
//         '23, Meenambakkam',
//         'Raja02@gmail.com'
//     );

//     await traveller.enterChildDetails();

//     await traveller.enterInvalidChildDOB();

//     await traveller.clickContinue();

//     await traveller.verifyChildAgeValidation();
// });














//--------------------------------------------------------------


//only for children age is more than 12 years validation with using pom

// const { test } = require('@playwright/test');

// const HomePage = require('../pages/HomePage');
// const SearchResultPage = require('../pages/SearchResultPage');
// const TravellerDetailsPage = require('../pages/TravellerDetailsPage');

// const { popupHandler } = require('../utils/popupHandler');

// test('Children Age is more than 12', async ({ browser }) => {

//     const context = await browser.newContext({
//         storageState: 'state.json'
//     });

//     const page = await context.newPage();

//     const home = new HomePage(page);
//     const search = new SearchResultPage(page);
//     const traveller = new TravellerDetailsPage(page);

//     await home.launchUrl();

//     const popup = new popupHandler(page);
//     await popup.HandleOfferPopup();

//     await home.verifyHomePage();

//     await home.selectCities(
//         'bengalore',
//         'chennai'
//     );

//     await home.selectDate();

//     await home.selectTraveller();

//     await home.searchFlight();

//     await search.selectCheapestFlight();

//     await search.clickBookButton();

//     await traveller.selectTraveller();

//     await traveller.fillContactDetails(
//         '600027',
//         '23,Meenambakkam',
//         'Raja02@gmail.com'
//     );

//     await traveller.fillChildDetails();

//     await traveller.clickContinue();

//     await traveller.verifyChildAgeValidation();
// }); 
























//--------------------------------------------------------------



//children age is more than 12 years validation without using pom

// const { test, expect } = require('@playwright/test');
// const{popupHandler}=require('../utils/popupHandler')

// test('Children Age is more than 12', async ({ browser }) => 
//     {
  
//     const context = await browser.newContext({
//         storageState: 'state.json'
//         });
 
//     const page = await context.newPage();
 
//     await page.goto('https://www.ixigo.com/', 
//         {
//               waitUntil: 'domcontentloaded'
//          });
 
//     await expect(page.getByText("Book International and Domestic Flights")).toBeVisible();

    
//     const ph= new popupHandler(page);
//     await  ph.HandleOfferPopup();
 
//     await page.getByTestId('originId').click();
    
//     const fromInput = page.getByRole('textbox').first();
//     await fromInput.fill('bengalore');
//     await page.getByText('Bengaluru, Karnataka, India').click();
 
    
//     const toInput = page.getByRole('textbox').first();
//     await toInput.fill('chennai');
//     await page.getByText('Chennai, Tamil Nadu, India').click();
    
//     await page.getByLabel('November 30, 2026').first().click();
    
//     const adults = page.locator('div').filter({ hasText: 'Adults' });
//     await adults.getByRole('button', { name: '1' }).nth(0).click();
    
//     const children = page.locator('div').filter({ hasText: 'Children' });
//     await children.getByRole('button', { name: '1' }).nth(1).click();
    
//     await page.getByText('Premium Economy').click();
    
//     await page.getByRole('button', { name: 'Done' }).click();
//     await page.getByRole('button', { name: 'Search' }).click();
    
//     await page.locator('input[value="cheapest"]').click();
//     await page.locator('input[type="checkbox"][value="MEAL"]').click();
    
//     await page.getByRole('button', { name: 'Book' }).nth(0).click();
     
//      // await page.getByRole('textbox').nth(1).click();
//      // await page.getByText('Mr', { exact: true }).click();
//     await page.getByRole('radio', { name: 'Assured Most Popular Free' }).click()
//     await page.locator('input[type="checkbox"]').nth(2).click();
    
//     await page.getByRole('button', { name: 'Confirm' }).click();
//     await page.getByRole('button', { name: 'Continue' }).click();
    
//     await page.locator('//label[text()="Pincode"]/following-sibling::input').fill("600027")
//     await page.locator("//label[text()='Address']/following-sibling::input").fill("23,Meenambakkam")
//     await page.locator('//label[text()="Email"]/following-sibling::input').fill("Raja02@gmail.com")
//     await page.getByRole('textbox').nth(1).click();
//     await page.getByText('Mstr', { exact: true }).click();
//     await page.getByRole('textbox').nth(2).fill("Viki")
//     await page.getByRole('textbox').nth(3).fill("P")
//     await page.getByRole('textbox', { name: 'DD/MM/YYYY' }).fill('23/11/2006');
//     await page.getByRole('button', { name: 'Continue' }).click();

    
//     await expect(
//         page.getByText('Age of the child should be 2-12 years on the date of travel')
//     ).toBeVisible(); 
//     //await page.pause()
//     const isVisible = await page
//     .getByText('Age of the child should be 2-12 years on the date of travel')
//     .isVisible();

//     console.log(isVisible); 
//     if (isVisible) {
//     await page.screenshot({
//         path: `screenshots/ChildAgeValidation.png`,
//         fullPage: true
//         });
//     }

//     expect(isVisible).toBeTruthy();
    
// });



//--------------------------------------------------------------
















//normal code 
 
// test.beforeAll('Ixigo Login', async ({ browser }) => {
 
    //     const context = await browser.newContext();
    //     const page = await context.newPage();
    //     await page.goto("https://www.ixigo.com/");
    //     await page.getByText('Log in/Sign up').first().click();
    //     await page.getByRole('textbox', { name: 'Enter Mobile Number' }).fill('6379206309');
    //     await page.getByRole('button', { name: 'Continue' }).click();
    //     const cg = page.locator('#wiz-iframe-intent').contentFrame().getByRole('button', { name: '×' });
    //     await cg.click();
    //     await page.pause();
    //     await expect(page.getByText("Book International and Domestic Flights")).toBeVisible();
    //     await context.storageState({ path: 'State.json' });
    //     await context.close();
    // }
    // )
    
/*
const { test, expect } = require('@playwright/test');
const{popupHandler}=require('../utils/popupHandler')

test('Flight page', async ({ browser }) => 
    {
  
    const context = await browser.newContext({
        storageState: 'state.json'
        });
    const page = await context.newPage();
    await page.goto('https://www.ixigo.com/', 
        {
              waitUntil: 'domcontentloaded'
         });
 
    await expect(page.getByText("Book International and Domestic Flights")).toBeVisible();

    
    const ph= new popupHandler(page);
    await  ph.HandleOfferPopup();
 
    await page.getByTestId('originId').click();
    
    const fromInput = page.getByRole('textbox').first();
    await fromInput.fill('bengalore');
    await page.getByText('Bengaluru, Karnataka, India').click();
 
    //await page.pause()
    
    const toInput = page.getByRole('textbox').first();
    await toInput.fill('chennai');
    await page.getByText('Chennai, Tamil Nadu, India').click();
 
    await page.getByLabel('November 30, 2026').first().click();
 
    const adults = page.locator('div').filter({ hasText: 'Adults' });
    await adults.getByRole('button', { name: '1' }).nth(0).click();

    await page.getByText('Premium Economy').click();
    
    await page.getByRole('button', { name: 'Done' }).click();
    await page.getByRole('button', { name: 'Search' }).click();
     
    await page.locator('input[value="cheapest"]').click();
    await page.locator('input[type="checkbox"][value="MEAL"]').click();
     
    await page.getByRole('button', { name: 'Book' }).nth(0).click();
     
     // await page.getByRole('textbox').nth(1).click();
     // await page.getByText('Mr', { exact: true }).click();
    await page.locator('input[type="checkbox"]').nth(2).click();
    await page.getByRole('button', { name: 'Confirm' }).click();
    await page.getByRole('radio', { name: 'Assured Most Popular Free' }).click()
    //await page.pause()
    await page.locator('//label[text()="Pincode"]/following-sibling::input').fill("600027")
    await page.locator("//label[text()='Address']/following-sibling::input").fill("23,Meenambakkam")
    await page.locator('//label[text()="Email"]/following-sibling::input').fill("Raja02@gmail.com")
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.waitForTimeout(1000)
    console.log("Successfully navigated to Seat Selection page");
          
     //await page.locator('div:nth-child(4) > div:nth-child(2) > .cursor-pointer').click()
     //await page.getByRole('button', { name: 'Next Flight' }).click();
    // await page.waitForTimeout(1000)
    //await page.pause()

     await page.locator('span.px-5px', { hasText: 'BOM-MAA' }).click();
     await page.locator(".cursor-pointer").nth(23).click()
     //await page.getByRole('button', { name: 'Continue' }).click();
     await page.getByRole('button', { name: 'Continue with current' })
    // await page.getByRole('Add',{exact:true}).click()
    
    
});



test('Invalid Email Validation', async ({ browser }) => {

    //test.setTimeout(120000);

    const context = await browser.newContext({
        storageState: 'state.json'
    });

    const page = await context.newPage();

    await page.goto('https://www.ixigo.com/', {
        waitUntil: 'domcontentloaded'
    });

    const ph = new popupHandler(page);
    await ph.HandleOfferPopup();
 
    await page.getByTestId('originId').click();
    await page.getByRole('textbox').first().fill('Bangalore');
    await page.getByText('Bengaluru, Karnataka, India').click();
 
    await page.getByRole('textbox').first().fill('Chennai');
    await page.getByText('Chennai, Tamil Nadu, India').click();

    await page.getByLabel('November 30, 2026').first().click();
 
    await page.getByRole('button', { name: 'Done' }).click();
 
    await page.getByRole('button', { name: 'Search' }).click();
 
    await page.locator('input[value="cheapest"]').click();
    await page.getByRole('button', { name: 'Book' }).first().click();

    await page.getByRole('radio', { name: 'Assured Most Popular Free' }).click()
    await page.locator('input[type="checkbox"]').nth(2).click();

 
     
    await page.locator('//label[text()="Pincode"]/following-sibling::input')
        .fill('600027');

    await page.locator("//label[text()='Address']/following-sibling::input")
        .fill('23, Meenambakkam');

    await page.locator('//label[text()="Email"]/following-sibling::input')
        .fill('Raja02gmail.com');

    await page.getByRole('button', { name: 'Continue' }).click();

    // await expect(
    //     page.getByText(/valid email/i)
    // ).toBeVisible();

    await page.screenshot({
    path: 'screenshots/InvalidEmailError.png',
    fullPage: true
        });

    console.log('Invalid Email validation displayed successfully');
});


test('Invalid Pincode Validation', async ({ browser }) => {

   // test.setTimeout(120000);

    const context = await browser.newContext({
        storageState: 'state.json'
    });

    const page = await context.newPage();

    await page.goto('https://www.ixigo.com/', {
        waitUntil: 'domcontentloaded'
    });

    const ph = new popupHandler(page);
    await ph.HandleOfferPopup();

    await page.getByTestId('originId').click();
    await page.getByRole('textbox').first().fill('Bangalore');
    await page.getByText('Bengaluru, Karnataka, India').click();

    await page.getByRole('textbox').first().fill('Chennai');
    await page.getByText('Chennai, Tamil Nadu, India').click();

    await page.getByLabel('November 30, 2026').first().click();
 
    await page.getByRole('button', { name: 'Done' }).click();
 
    await page.getByRole('button', { name: 'Search' }).click();
 
    await page.locator('input[value="cheapest"]').click();
    await page.getByRole('button', { name: 'Book' }).first().click();
 
    await page.locator('input[type="checkbox"]').nth(4).click();
    //await page.getByRole('button', { name: 'Confirm' }).click();
    await page.getByRole('radio', { name: 'Assured Most Popular Free' }).click()

 
    await page.locator('//label[text()="Pincode"]/following-sibling::input')
        .fill('123');
 
    await page.locator("//label[text()='Address']/following-sibling::input")
        .fill('23, Meenambakkam');
 
    await page.locator('//label[text()="Email"]/following-sibling::input')
        .fill('test@gmail.com');
 
    await page.getByRole('button', { name: 'Continue' }).click();
 
    await expect(
        page.getByText(/pincode/i)
    ).toBeVisible();
 
    await page.screenshot({
        path: `screenshots/InvalidPincode_${Date.now()}.png`,
        fullPage: true
    });

    console.log('Invalid Pincode validation displayed successfully');
});



test('Children Age is more than 12', async ({ browser }) => 
    {
  
    const context = await browser.newContext({
        storageState: 'state.json'
        });
 
    const page = await context.newPage();
 
    await page.goto('https://www.ixigo.com/', 
        {
              waitUntil: 'domcontentloaded'
         });
 
    await expect(page.getByText("Book International and Domestic Flights")).toBeVisible();

    
    const ph= new popupHandler(page);
    await  ph.HandleOfferPopup();
 
    await page.getByTestId('originId').click();
    
    const fromInput = page.getByRole('textbox').first();
    await fromInput.fill('bengalore');
    await page.getByText('Bengaluru, Karnataka, India').click();
 
    
    const toInput = page.getByRole('textbox').first();
    await toInput.fill('chennai');
    await page.getByText('Chennai, Tamil Nadu, India').click();
    
    await page.getByLabel('November 30, 2026').first().click();
    
    const adults = page.locator('div').filter({ hasText: 'Adults' });
    await adults.getByRole('button', { name: '1' }).nth(0).click();
    
    const children = page.locator('div').filter({ hasText: 'Children' });
    await children.getByRole('button', { name: '1' }).nth(1).click();
    
    await page.getByText('Premium Economy').click();
    
    await page.getByRole('button', { name: 'Done' }).click();
    await page.getByRole('button', { name: 'Search' }).click();
    
    await page.locator('input[value="cheapest"]').click();
    await page.locator('input[type="checkbox"][value="MEAL"]').click();
    
    await page.getByRole('button', { name: 'Book' }).nth(0).click();
     
     // await page.getByRole('textbox').nth(1).click();
     // await page.getByText('Mr', { exact: true }).click();
    await page.getByRole('radio', { name: 'Assured Most Popular Free' }).click()
    await page.locator('input[type="checkbox"]').nth(2).click();
    
    await page.getByRole('button', { name: 'Confirm' }).click();
    await page.getByRole('button', { name: 'Continue' }).click();
    
    await page.locator('//label[text()="Pincode"]/following-sibling::input').fill("600027")
    await page.locator("//label[text()='Address']/following-sibling::input").fill("23,Meenambakkam")
    await page.locator('//label[text()="Email"]/following-sibling::input').fill("Raja02@gmail.com")
    await page.getByRole('textbox').nth(1).click();
    await page.getByText('Mstr', { exact: true }).click();
    await page.getByRole('textbox').nth(2).fill("Viki")
    await page.getByRole('textbox').nth(3).fill("P")
    await page.getByRole('textbox', { name: 'DD/MM/YYYY' }).fill('23/11/2006');
    await page.getByRole('button', { name: 'Continue' }).click();

    
    await expect(
        page.getByText('Age of the child should be 2-12 years on the date of travel')
    ).toBeVisible(); 
    //await page.pause()
    const isVisible = await page
    .getByText('Age of the child should be 2-12 years on the date of travel')
    .isVisible();

    console.log(isVisible); 
    if (isVisible) {
    await page.screenshot({
        path: `screenshots/ChildAgeValidation.png`,
        fullPage: true
        });
    }

    expect(isVisible).toBeTruthy();
    
});

*/





















































  
    

   
 





    



 


     
     
  
    
     

     
    
     
     
     






 





 
 
























//do not distrub the code

// const { test, expect } = require('@playwright/test');
// // test.beforeAll('Ixigo Login', async ({ browser }) => {
 
// //     const context = await browser.newContext();
// //     const page = await context.newPage();
// //     await page.goto("https://www.ixigo.com/");
// //     await page.getByText('Log in/Sign up').first().click();
// //     await page.getByRole('textbox', { name: 'Enter Mobile Number' }).fill('6379206309');
// //     await page.getByRole('button', { name: 'Continue' }).click();
// // const cg = page.locator('#wiz-iframe-intent').contentFrame().getByRole('button', { name: '×' });
// //  await cg.click();
// //     await page.pause();
// //     await expect(page.getByText("Book International and Domestic Flights")).toBeVisible();
// //     await context.storageState({ path: 'State.json' });
// //     await context.close();
// // }
// // )
 
 
// test("siva flight section", async ({ browser }) => {
//     const webcontext = await browser.newContext({ storageState: 'state.json' });
//     const page = await webcontext.newPage();
//     await page.goto("https://www.ixigo.com/");
//     await page.waitForTimeout(3000)
//     console.log("sivas code ");
 
 
// });
 
 
// test("dhivya hotel sectoion", async ({ browser }) => {
//     const webcontext = await browser.newContext({ storageState: 'state.json' });
 
//     const page = await webcontext.newPage();
//     await page.goto("https://www.ixigo.com/");
//         await page.waitForTimeout(3000)
 
//     console.log("dhivyas code");
 
 
// });
 
// test("preetha hotel sectoion", async ({ browser }) => {
//     const webcontext = await browser.newContext({ storageState: 'state.json' });
 
//     const page = await webcontext.newPage();
//     await page.goto("https://www.ixigo.com/");
//         await page.waitForTimeout(3000)
 
//     console.log("preetha code");
 
 
// });
 
// test("arun hotel sectoion", async ({ browser }) => {
//     const webcontext = await browser.newContext({ storageState: 'state.json' });
 
//     const page = await webcontext.newPage();
//     await page.goto("https://www.ixigo.com/");
//         await page.waitForTimeout(3000)
 
//     console.log("arun code");
 
 
// });








  



















//does not support for direct API access for flight search. The Ixigo Flight Search API is protected and cannot be accessed directly through a simple GET request.
//Ixigo is protecting this endpoint from direct API access.

// const { test } = require('@playwright/test');

// test('Validate Ixigo Flight Search API', async ({ request }) => {

//     const response = await request.get(
//         'https://www.ixigo.com/flights/v2/search/stream?origin=BLR&destination=MAA&leave=17112026&return=&adults=1&children=1&infants=0&class=e&airlineFareType=REGULAR&version=2.0&searchSrc=Search%20Form&utm_source=brand_g&utm_medium=paid_search_google',
//         {
//             headers: {
//                 'User-Agent':
//                     'Mozilla/5.0'
//             }
//         }
//     );

//     console.log(response.status());

//     console.log(await response.text());
// });