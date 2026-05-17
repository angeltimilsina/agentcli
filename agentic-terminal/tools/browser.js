const { chromium } = require("playwright");

async function openBrowser(url) {
  const context = await chromium.launchPersistentContext(
    "./storage/profiles/default",
    { headless: false }
  );

  const page = await context.newPage();
  await page.goto(url);

  return `Opened browser at ${url}`;
}

module.exports = { openBrowser };
