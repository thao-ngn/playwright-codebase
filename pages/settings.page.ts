import { expect } from '@playwright/test';
import { BasePage } from './base.page';

export class SettingsPage extends BasePage {
  private permalinkOption = (structure: string) => this.page.getByRole('radio', { name: structure });
  private customStructureInput = () => this.page.getByLabel('Custom Structure');
  private saveButton = () => this.page.getByRole('button', { name: 'Save Changes' });
  private permalinkUpdatedNotice = () => this.page.getByText('Permalink structure updated.');

  async gotoPermalinks(): Promise<void> {
    await super.goto('/wp-admin/options-permalink.php');
  }

  async attemptUpdatePermalink(structure: string): Promise<void> {
    const option = this.permalinkOption(structure);
    if (await option.count()) {
      await option.check();
    } else {
      await this.permalinkOption('Custom Structure').check();
      await this.customStructureInput().fill(structure);
    }
    await this.saveButton().click();
  }

  async updatePermalink(structure: string): Promise<void> {
    await this.attemptUpdatePermalink(structure);
    await expect(this.permalinkUpdatedNotice()).toBeVisible();
  }

  // Changing Permalinks affects the entire site, so always restore the default (Plain) structure.
  async resetToDefault(): Promise<void> {
    await this.updatePermalink('Plain');
  }

  async expectCustomStructureValue(value: string): Promise<void> {
    await expect(this.customStructureInput()).toHaveValue(value);
  }
}
