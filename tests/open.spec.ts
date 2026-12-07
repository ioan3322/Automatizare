import { test, expect } from '@mobilewright/test';

// Prima automatizare: deschide Setarile, intra in "About emulated device" si verifica titlul.
test("Deschide Aplicatia", async ({ screen }) => {
  await expect(screen.getByText('Products')).toBeVisible();
});
