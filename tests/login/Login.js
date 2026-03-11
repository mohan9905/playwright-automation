import { Page, Locator } from '@playwright/test';

export class Login {

  constructor(page) {
    this.page = page;
    this.headerBoxText = page.getByText('Register : : Login', { exact: true });
    this.emailIdInput = page.getByRole('textbox', { name: 'Email Id', exact: true });
    this.passwordInput = page.getByRole('textbox', { name: 'Password', exact: true });
    this.submitButton = page.getByRole('button', { name: 'Submit', exact: true });
  }

  async clickHeaderboxtext() {
    await this.headerBoxText.click();
  }

  async fillEmailidinput(value) {
    await this.emailIdInput.fill(value);
  }

  async fillPasswordinput(value) {
    await this.passwordInput.fill(value);
  }

  async clickSubmitbutton() {
    await this.submitButton.click();
  }

}
