import { test, expect } from '@mobilewright/test';

test('scroll in lista de produse', async ({ screen }) => {
  await expect(screen.getByText('Products')).toBeVisible();

  await screen.swipe('up');
  await screen.swipe('down');

});