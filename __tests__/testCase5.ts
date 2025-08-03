import { Stagehand, Page, BrowserContext } from '@browserbasehq/stagehand';
import StagehandConfig from '../stagehand.config';
import { checkMultipleImagesStretch } from 'image-stretch-detector';

// Declare Stagehand instances
let stagehand: Stagehand;
let page: Page;
let context: BrowserContext;

// Setup before tests
beforeAll(async () => {
  stagehand = new Stagehand({ ...StagehandConfig });
  await stagehand.init();
  page = stagehand.page;
  context = stagehand.context;
}, 30000); // Allow up to 30s

// Cleanup after tests
afterAll(async () => {
  await stagehand.close();
});

// Main Test: Check multiple images for stretching
test('Check multiple images for stretching on Renty.ae', async () => {
  // STEP 1: Navigate to Renty homepage
  await page.goto('https://renty.ae', { waitUntil: 'domcontentloaded' });
  console.log('Navigated to https://renty.ae');

  // STEP 2: Selectors of the images you want to test (from DevTools)
  const selectors = [
    'img.home-page-banner',
    'img.cars-slider-image',
    // i could add more if needed
  ];

  // STEP 3: Run the stretch check for each selector
  const threshold = 0.05;
  const results = await checkMultipleImagesStretch(page, selectors, threshold);

  // STEP 4: Log & assert each result
  for (const res of results) {
    console.log(`\n Result for selector "${res.selector}":`);

    if (res.error) {
      console.error(`Error: ${res.error}`);
    } else {
      console.log(
        `Displayed Aspect Ratio:${res.displayedAspectRatio?.toFixed(2)}`
      );
      console.log(`Natural Aspect Ratio:${res.naturalAspectRatio?.toFixed(2)}`);
      console.log(`Is Stretched? ${res.isStretched}`);
      expect(typeof res.isStretched).toBe('boolean');
    }
  }
}, 60000);
