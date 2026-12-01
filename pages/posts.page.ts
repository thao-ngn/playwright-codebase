import { expect } from '@playwright/test';
import { BasePage } from './base.page';

export class PostsPage extends BasePage {
  private addNewButton = () => this.page.getByRole('link', { name: 'Add New Post' });
  private titleInput = () => this.page.getByLabel('Add title');
  private contentEditor = () => this.page.locator('.block-editor-writing-flow');
  private publishButton = () => this.page.getByRole('button', { name: 'Publish', exact: true });
  private searchInput = () => this.page.getByPlaceholder('Search posts');
  private searchSubmitButton = () => this.page.getByRole('button', { name: 'Search Posts' });
  private noPostsFoundMessage = () => this.page.getByText('No posts found.', { exact: true });
  private postRow = (title: string) => this.page.getByRole('row', { name: title });
  private editLink = (title: string) => this.postRow(title).getByRole('link', { name: title, exact: true });
  private trashLink = (title: string) => this.postRow(title).getByRole('link', { name: 'Trash' });
  private restoreLink = (title: string) => this.postRow(title).getByRole('link', { name: 'Restore' });
  private rowCheckbox = (title: string) => this.postRow(title).getByRole('checkbox');
  private bulkActionSelect = () => this.page.getByLabel('Select bulk action');
  private applyButton = () => this.page.getByRole('button', { name: 'Apply', exact: true });
  private updateButton = () => this.page.getByRole('button', { name: 'Update', exact: true });

  async goto(): Promise<void> {
    await super.goto('/wp-admin/edit.php');
  }

  async createPost(title: string, content: string): Promise<void> {
    await this.addNewButton().click();
    await this.titleInput().fill(title);
    await this.contentEditor().click();
    await this.page.keyboard.type(content);

    // Publishing takes two steps: the first click opens the confirmation panel; the second click in the panel publishes.
    await this.publishButton().click();
    await this.publishButton().last().click();

    await expect(this.page.getByText('Post published.')).toBeVisible();
  }

  async searchPost(keyword: string): Promise<void> {
    await this.searchInput().fill(keyword);
    await this.searchSubmitButton().click();
  }

  noPostsFoundMessageLocator() {
    return this.noPostsFoundMessage();
  }

  postTitleLocator(title: string) {
    return this.postRow(title).getByRole('link', { name: title, exact: true }).first();
  }

  async editPost(title: string, newTitle: string, content: string): Promise<void> {
    await this.editLink(title).click();
    await this.titleInput().fill(newTitle);

    await this.contentEditor().click();
    await this.page.keyboard.press('ControlOrMeta+A');
    await this.page.keyboard.type(content);

    await this.updateButton().click();
    await expect(this.page.getByText('Post updated.')).toBeVisible();
  }

  async isPostVisible(title: string): Promise<boolean> {
    await this.searchPost(title);
    return this.postRow(title).isVisible();
  }

  async deletePost(title: string): Promise<void> {
    await this.postRow(title).hover();
    await this.trashLink(title).click();
    await expect(this.page.getByText('Post moved to the Trash.')).toBeVisible();
  }

  async bulkDelete(titles: string[]): Promise<void> {
    for (const title of titles) {
      await this.rowCheckbox(title).check();
    }
    await this.bulkActionSelect().selectOption('Move to Trash');
    await this.applyButton().click();
  }

  async restorePost(title: string): Promise<void> {
    await super.goto('/wp-admin/edit.php?post_status=trash');
    await this.restoreLink(title).click();
    await expect(this.page.getByText('1 post restored from the Trash.')).toBeVisible();
  }
}
