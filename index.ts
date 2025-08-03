import { Stagehand, Page, BrowserContext } from '@browserbasehq/stagehand';
import StagehandConfig from './stagehand.config.js';
import chalk from 'chalk';
import boxen from 'boxen';
import { ok, err, Result } from 'neverthrow'; // ✅ Neverthrow for better error handling
import { z } from 'zod'; // ✅ Import Zod

/**
 * 🤘 Welcome to Stagehand! Thanks so much for trying us out!
 * 🛠️ CONFIGURATION: stagehand.config.ts will help you configure Stagehand
 *
 * 📝 Check out our docs for more fun use cases, like building agents
 * https://docs.stagehand.dev/
 *
 * 💬 If you have any feedback, reach out to us on Slack!
 * https://stagehand.dev/slack
 *
 * 📚 You might also benefit from the docs for Zod, Browserbase, and Playwright:
 * - https://zod.dev/
 * - https://docs.browserbase.com/
 * - https://playwright.dev/docs/intro
 */

// By monday I need to use the test runner. go over the jest documentation.
// ✅ Define Zod schema for a simple boolean response
const BooleanSchema = z.boolean();

async function main({
  page,
  context,
  stagehand,
}: {
  page: Page;
  context: BrowserContext;
  stagehand: Stagehand;
}) {
  console.log('Test Case 4: Sticky Navbar Validation');

  // Arrange: Setup test preconditions
  console.log(' Given I am on the Beno homepage...');
  const navigateResult = await navigateToBenoHomepage(page);
  if (navigateResult.isErr()) {
    console.error('Failed to navigate:', navigateResult.error.message);
    return;
  }

  // Act: Perform actions
  console.log(' When I verify the navigation bar at the top...');
  const navbarCheckResult = await verifyNavbarAtTop(page);
  if (navbarCheckResult.isErr()) {
    console.error(
      'Navbar not visible at the top:',
      navbarCheckResult.error.message
    );
    return;
  }

  console.log('Smoothly scroll down halfway through the page...');
  const scrollResult = await smoothScrollHalfway(page);
  if (scrollResult.isErr()) {
    console.error(
      'Failed during smooth scrolling:',
      scrollResult.error.message
    );
    return;
  }

  console.log(
    ' And I verify the navigation bar remains visible while scrolling...'
  );
  const stickyCheckResult = await verifyStickyNavbar(page);
  if (stickyCheckResult.isErr()) {
    console.error('Navbar is not sticky:', stickyCheckResult.error.message);
    return;
  }

  // Assert: Validation already handled by Zod inside helpers
  console.log('✅ Navigation bar is sticky and visible during scrolling.');
  await page.waitForTimeout(2000); // Pause for visual confirmation
}

// Helper function to Navigate to homepage
async function navigateToBenoHomepage(
  page: Page
): Promise<Result<void, Error>> {
  try {
    await page.goto('https://www.beno.com', { waitUntil: 'networkidle' });
    console.log(' Navigated to Beno homepage');
    return ok(undefined);
  } catch (error) {
    return err(new Error('Failed to navigate to Beno homepage'));
  }
}

// Helper function to Verify navbar at the top
async function verifyNavbarAtTop(page: Page): Promise<Result<boolean, Error>> {
  try {
    const navSelector = 'header';
    const navExists = await page.$(navSelector);

    if (!navExists) {
      return err(new Error('Navigation bar element not found in the DOM!'));
    }

    const navVisibleAtTop = await page.evaluate((selector) => {
      const nav = document.querySelector(selector);
      if (!nav) return false;
      const rect = nav.getBoundingClientRect();
      return rect.top === 0; // Navbar at the top
    }, navSelector);

    // ✅ Validate boolean result using Zod
    const validation = BooleanSchema.safeParse(navVisibleAtTop);
    if (!validation.success) {
      return err(
        new Error('Invalid data: Navbar top check did not return a boolean!')
      );
    }

    if (!validation.data) {
      return err(
        new Error('Navigation bar is not visible at the top of the page!')
      );
    }

    console.log('✅ Navigation bar is visible at the top of the viewport');
    return ok(validation.data);
  } catch (error) {
    return err(new Error('Error while verifying navbar at the top'));
  }
}

// Helper function to Smoothly scroll halfway
async function smoothScrollHalfway(page: Page): Promise<Result<void, Error>> {
  try {
    await page.evaluate(async () => {
      await new Promise<void>((resolve) => {
        const distance = document.body.scrollHeight / 2;
        window.scrollBy({
          top: distance,
          behavior: 'smooth',
        });
        setTimeout(resolve, 2000); // Wait for smooth scroll
      });
    });
    console.log(' Smoothly scrolled down to 50% of the page height');
    return ok(undefined);
  } catch (error) {
    return err(new Error('Failed during smooth scrolling'));
  }
}

// Helper function to Verify navbar remains visible
async function verifyStickyNavbar(page: Page): Promise<Result<boolean, Error>> {
  try {
    const navSelector = 'header';

    const navVisibleWhileScrolling = await page.evaluate((selector) => {
      const nav = document.querySelector(selector);
      if (!nav) return false;
      const rect = nav.getBoundingClientRect();
      return rect.top >= 0 && rect.bottom > 0; // Navbar still visible
    }, navSelector);

    // ✅ Validate boolean result using Zod
    const validation = BooleanSchema.safeParse(navVisibleWhileScrolling);
    if (!validation.success) {
      return err(
        new Error('Invalid data: Sticky navbar check did not return a boolean!')
      );
    }

    if (!validation.data) {
      return err(
        new Error('Navigation bar is not sticky and visible while scrolling!')
      );
    }

    console.log('✅ Navigation bar remains fixed and visible while scrolling');
    return ok(validation.data);
  } catch (error) {
    return err(new Error('Error while verifying sticky navbar'));
  }
}
/**
 * This is the main function that runs when you do npm run start
 *
 * YOU PROBABLY DON'T NEED TO MODIFY ANYTHING BELOW THIS POINT!
 *
 */
async function run() {
  const stagehand = new Stagehand({
    ...StagehandConfig,
  });
  await stagehand.init();

  if (StagehandConfig.env === 'BROWSERBASE' && stagehand.browserbaseSessionID) {
    console.log(
      boxen(
        `View this session live in your browser: \n${chalk.blue(
          `https://browserbase.com/sessions/${stagehand.browserbaseSessionID}`
        )}`,
        {
          title: 'Browserbase',
          padding: 1,
          margin: 3,
        }
      )
    );
  }

  const page = stagehand.page;
  const context = stagehand.context;
  await main({
    page,
    context,
    stagehand,
  });
  await stagehand.close();
  console.log(
    `\n🤘 Thanks so much for using Stagehand! Reach out to us on Slack if you have any feedback: ${chalk.blue(
      'https://stagehand.dev/slack'
    )}\n`
  );
}

run();
