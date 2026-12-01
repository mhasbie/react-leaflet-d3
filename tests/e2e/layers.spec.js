const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('.leaflet-container')).toBeVisible();
	await expect.poll(() => page.evaluate(() => Boolean(window.fixture))).toBe(true);
});

test('mounts both layers and renders hexbin cells', async ({ page }) => {
	const layersAttached = await page.evaluate(() => {
		const { map, hexbinLayer, pingLayer } = window.fixture;
		return map.hasLayer(hexbinLayer) && map.hasLayer(pingLayer);
	});

	expect(layersAttached).toBe(true);
	await expect(page.locator('.hexbin-hexagon').first()).toBeVisible();
});

test('forwards a ping with its custom CSS class', async ({ page }) => {
	await page.getByRole('button', { name: 'Add ping' }).click();

	await expect(page.locator('circle.ping.e2e-ping')).toHaveCount(1);
});

test('removes both Leaflet layers when unmounted', async ({ page }) => {
	await page.getByRole('button', { name: 'Add ping' }).click();
	await expect(page.locator('circle.ping.e2e-ping')).toHaveCount(1);
	await page.getByRole('button', { name: 'Remove layers' }).click();

	await expect.poll(() => page.evaluate(() => {
		const { map, hexbinLayer, pingLayer } = window.fixture;
		return !map.hasLayer(hexbinLayer) && !map.hasLayer(pingLayer);
	})).toBe(true);
});
