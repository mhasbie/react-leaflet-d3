const { test, expect } = require('@playwright/test');

test('renders the demo layers and ping controls without runtime errors', async ({ page }) => {
	const pageErrors = [];
	page.on('pageerror', (error) => pageErrors.push(error.message));

	await page.goto('/demo');
	await expect(page.getByLabel('Latitude')).toBeVisible();
	await expect(page.getByLabel('Longitude')).toBeVisible();
	await expect(page.locator('.leaflet-container')).toBeVisible();
	await expect(page.locator('.hexbin-hexagon').first()).toBeVisible();

	await page.getByRole('button', { name: 'Ping', exact: true }).click();
	await expect(page.locator('circle.ping')).toHaveCount(1);
	expect(pageErrors).toEqual([]);
});
