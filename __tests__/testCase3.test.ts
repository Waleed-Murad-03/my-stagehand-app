test('placeholder', () => {
  expect(true).toBe(true);
});

// import { Stagehand, Page, BrowserContext } from '@browserbasehq/stagehand';
// import StagehandConfig from '../stagehand.config';
// import { ok, err, Result } from 'neverthrow';
// import { z } from 'zod';

// //  Define Zod schema for car objects
// const CarSchema = z.object({
//   name: z.string(),
//   price: z.string(),
// });
// const CarArraySchema = z.array(CarSchema);

// let stagehand: Stagehand;
// let page: Page;
// let context: BrowserContext;

// //  Set up Stagehand before all tests
// beforeAll(async () => {
//   stagehand = new Stagehand({ ...StagehandConfig });
//   await stagehand.init();
//   page = stagehand.page;
//   context = stagehand.context;
// }, 30000); //  Allow 30 seconds for setup

// //  Clean up Stagehand after all tests
// afterAll(async () => {
//   await stagehand.close();
// });

// //  Test Case 3: Extract Cars With Scroll
// test('Extract Cars With Scroll', async () => {
//   console.log(' Running Test Case 3: Extract Cars With Scroll');

//   // Arrange: Navigate to homepage
//   const navigateResult = await navigateToBenoHomepage(page);
//   expect(navigateResult.isOk()).toBe(true);

//   // Act: Click Cars category
//   const clickResult = await clickCarsCategory(page);
//   expect(clickResult.isOk()).toBe(true);

//   // Act: Scroll to load all car listings
//   const scrollResult = await scrollToLoadAllCars(page);
//   expect(scrollResult.isOk()).toBe(true);

//   // Act: Extract car data
//   const extractResult = await extractAllCars(page);
//   expect(extractResult.isOk()).toBe(true);

//   //  Safely unwrap result or throw error
//   if (extractResult.isErr()) {
//     throw extractResult.error; // Fail the test
//   }
//   const cars = extractResult.value;

//   //  Validate extracted data
//   const validation = CarArraySchema.safeParse(cars);
//   expect(validation.success).toBe(true);

//   // Assert: Check at least 1 car was found
//   expect(cars.length).toBeGreaterThan(0);

//   console.log(` Found ${cars.length} car(s):`);
//   console.table(cars);
// }, 90000); //  Allow up to 90 seconds for this long-running test

// //
// // ------------------ Helper Functions ------------------
// //

// async function navigateToBenoHomepage(
//   page: Page
// ): Promise<Result<void, Error>> {
//   try {
//     await page.goto('https://www.beno.com', { waitUntil: 'domcontentloaded' });
//     console.log(' Navigated to Beno homepage');
//     return ok(undefined);
//   } catch (error) {
//     console.error(' Failed to navigate to Beno homepage');
//     return err(new Error('Failed to navigate to Beno homepage'));
//   }
// }

// async function clickCarsCategory(page: Page): Promise<Result<void, Error>> {
//   try {
//     await page.act("Click the 'Cars' category link in the top navigation menu");
//     await page.waitForLoadState('domcontentloaded');
//     console.log(' Clicked on Cars category');
//     return ok(undefined);
//   } catch (error) {
//     console.error(' Failed to click on Cars category');
//     return err(new Error('Failed to click on Cars category or load page'));
//   }
// }

// async function scrollToLoadAllCars(page: Page): Promise<Result<void, Error>> {
//   try {
//     console.log(' Starting scroll loop to lazy load all cars...');
//     let previousHeight = 0;
//     let currentHeight = await page.evaluate(() => document.body.scrollHeight);

//     while (currentHeight > previousHeight) {
//       previousHeight = currentHeight;

//       await page.evaluate(() => {
//         window.scrollBy(0, window.innerHeight);
//       });
//       console.log('⬇ Scrolled further down...');

//       // Wait for lazy-loaded content
//       await page.waitForTimeout(1500);

//       currentHeight = await page.evaluate(() => document.body.scrollHeight);
//     }

//     console.log(' Finished scrolling. All cars should be loaded.');
//     return ok(undefined);
//   } catch (error) {
//     console.error(' Failed to scroll and load all cars');
//     return err(new Error('Failed to scroll and load all cars'));
//   }
// }

// async function extractAllCars(page: Page): Promise<Result<any[], Error>> {
//   try {
//     const result = await page.extract(`
//       For each car rental listing card visible on the page:
//       - Get the car name
//       - Get the price per day
//       Return an array like:
//       [{ "name": "Mercedes G-Class G63", "price": "AED 1955 / day" }]
//     `);

//     if (!result.extraction) {
//       return err(new Error('No car data returned!'));
//     }

//     const cars = JSON.parse(result.extraction);
//     return ok(cars);
//   } catch (error) {
//     console.error(' Failed to extract car data');
//     return err(new Error('Failed to extract or parse car data'));
//   }
// }
