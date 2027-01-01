import { test, expect } from '@playwright/test';
import { LoginPage } from '../helpers/login.js';
import { OtpForm } from '../helpers/otp-form.js';
import { TEST_PASSWORD } from '../setup/global-setup.js';

test.describe('Hint next to the OTP field', () => {
  test('the loginEmailOtpHint message is shown next to the field, with its link kept', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const otpForm = new OtpForm(page);

    await loginPage.goto('test-form-hint');
    await loginPage.login('hint-user', TEST_PASSWORD);
    await otpForm.expectVisible();

    const hint = page.locator('#email-otp-hint');
    await expect(hint).toContainText('Delivered to the Team chat room');
    const link = hint.getByRole('link', { name: 'Team chat' });
    await expect(link).toHaveAttribute('href', 'https://chat.example.com/room?x=1');
    await expect(link).toHaveAttribute('target', '_blank');
  });

  test('nothing is shown when loginEmailOtpHint is not defined', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const otpForm = new OtpForm(page);

    await loginPage.goto('test-client-in-email');
    await loginPage.login('client-user', TEST_PASSWORD);
    await otpForm.expectVisible();

    await expect(page.locator('#email-otp-hint')).toHaveCount(0);
  });
});
