test('placeholder', () => {
  expect(true).toBe(true);
});
// import { Stagehand, Page, BrowserContext } from '@browserbasehq/stagehand';
// import StagehandConfig from '../stagehand.config';
// import { ok, err, Result } from 'neverthrow';
// import { z } from 'zod';

// //  Define Zod schema for boolean results
// const BooleanSchema = z.boolean();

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

// //  Test Case 4: Sticky Navbar Validation
// test('Sticky Navbar Validation', async () => {
//   console.log(' Running Test Case 4: Sticky Navbar Validation');

//   // Arrange: Navigate to homepage
//   const navigateResult = await navigateToBenoHomepage(page);
//   expect(navigateResult.isOk()).toBe(true);

//   // Act: Verify navbar is visible at the top
//   const navbarCheckResult = await verifyNavbarAtTop(page);
//   expect(navbarCheckResult.isOk()).toBe(true);

//   // Act: Smoothly scroll down halfway
//   const scrollResult = await smoothScrollHalfway(page);
//   expect(scrollResult.isOk()).toBe(true);

//   // Act: Verify navbar remains sticky
//   const stickyCheckResult = await verifyStickyNavbar(page);
//   expect(stickyCheckResult.isOk()).toBe(true);

//   console.log(' Navbar remained visible and sticky while scrolling.');
// }, 60000); //  Allow up to 60 seconds for this test

// // Produce playright code from stagehand.
// // We could try to extend the funcuianlity of serneity to make it work with Stagehand.

// //
// // ------------------ Helper Functions ------------------
// //

// async function navigateToBenoHomepage(
//   page: Page
// ): Promise<Result<void, Error>> {
//   try {
//     await page.goto('https://www.beno.com', { waitUntil: 'networkidle' });
//     console.log(' Navigated to Beno homepage');
//     return ok(undefined);
//   } catch (error) {
//     console.error(' Failed to navigate to Beno homepage');
//     return err(new Error('Failed to navigate to Beno homepage'));
//   }
// }

// async function verifyNavbarAtTop(page: Page): Promise<Result<boolean, Error>> {
//   try {
//     const navSelector = 'header';
//     const navExists = await page.$(navSelector);

//     if (!navExists) {
//       return err(new Error('Navigation bar element not found in the DOM!'));
//     }

//     const navVisibleAtTop = await page.evaluate((selector) => {
//       const nav = document.querySelector(selector);
//       if (!nav) return false;
//       const rect = nav.getBoundingClientRect();
//       return rect.top === 0; // Navbar at the top
//     }, navSelector);

//     //  Validate using Zod
//     const validation = BooleanSchema.safeParse(navVisibleAtTop);
//     if (!validation.success) {
//       return err(new Error('Navbar top check did not return a boolean!'));
//     }

//     if (!validation.data) {
//       return err(
//         new Error('Navigation bar is not visible at the top of the page!')
//       );
//     }

//     console.log(' Navbar is visible at the top of the viewport');
//     return ok(validation.data);
//   } catch (error) {
//     console.error(' Error while verifying navbar at the top');
//     return err(new Error('Error while verifying navbar at the top'));
//   }
// }

// async function smoothScrollHalfway(page: Page): Promise<Result<void, Error>> {
//   try {
//     await page.evaluate(async () => {
//       await new Promise<void>((resolve) => {
//         const distance = document.body.scrollHeight / 2;
//         window.scrollBy({
//           top: distance,
//           behavior: 'smooth',
//         });
//         setTimeout(resolve, 2000); // Wait for smooth scroll
//       });
//     });
//     console.log(' Smoothly scrolled halfway down the page');
//     return ok(undefined);
//   } catch (error) {
//     console.error(' Failed during smooth scrolling');
//     return err(new Error('Failed during smooth scrolling'));
//   }
// }

// async function verifyStickyNavbar(page: Page): Promise<Result<boolean, Error>> {
//   try {
//     const navSelector = 'header';

//     const navVisibleWhileScrolling = await page.evaluate((selector) => {
//       const nav = document.querySelector(selector);
//       if (!nav) return false;
//       const rect = nav.getBoundingClientRect();
//       return rect.top >= 0 && rect.bottom > 0; // Navbar still visible
//     }, navSelector);

//     //  Validate using Zod
//     const validation = BooleanSchema.safeParse(navVisibleWhileScrolling);
//     if (!validation.success) {
//       return err(new Error('Sticky navbar check did not return a boolean!'));
//     }

//     if (!validation.data) {
//       return err(
//         new Error('Navigation bar is not sticky and visible while scrolling!')
//       );
//     }

//     console.log(' Navbar remains fixed and visible while scrolling');
//     return ok(validation.data);
//   } catch (error) {
//     console.error(' Error while verifying sticky navbar');
//     return err(new Error('Error while verifying sticky navbar'));
//   }
// }
