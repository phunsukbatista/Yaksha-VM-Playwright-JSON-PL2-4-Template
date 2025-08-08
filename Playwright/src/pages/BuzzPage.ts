import { Page, Locator, expect } from "@playwright/test";
import path from "path";

const filePath = path.resolve(__dirname, "../../TestImage.jpg");

/**
 * Page Object Model for Buzz Page interactions.
 */
export default class buzzPage {

  readonly page: Page;
  private buzzLink: Locator;
  private firstPostFooter: Locator;
  private deleteToggle: Locator;
  private deleteButton: Locator;
  private verifyCmnt: Locator;
  private deleteConfirmation: Locator;
  private cmnt: Locator;
  private sharephoto: Locator;
  private buzzImage: Locator;
  private submitButton: Locator;
  private photoComment: Locator;
  private likeCount: Locator;
  private likeButton: Locator;
  private commentInput: Locator;
  private firstCommentButton: Locator;
  private latestComment: Locator;

  constructor(page: Page) {

    this.page = page;
    this.buzzLink = page.locator("");
    this.sharephoto = page.locator("");
    this.buzzImage = page.locator("");
    this.submitButton = page.locator("");
    this.photoComment = page.locator("");
    this.firstPostFooter = page.locator("");
    this.likeCount = this.firstPostFooter.locator("");
    this.likeButton = this.firstPostFooter.locator("");
    this.commentInput = this.page.locator("");
    this.firstCommentButton = this.page.locator("");
    this.latestComment = this.page.locator("");
    this.verifyCmnt = this.page.locator("");
    this.cmnt = this.page.locator("");
    this.deleteToggle = page.locator("");
    this.deleteButton = page.locator("");
    this.firstPostFooter = page.locator("");
    this.deleteConfirmation = page.locator("");
    this.verifyCmnt = this.page.locator("");
  }

  /**
   * Uploads a photo post and returns the success message text.
   */
  async SharePhotoPost(): Promise<string> {
    return "";
  }

  /**
   * Likes the first post and returns the like count before and after the click.
   */
  async likePost(): Promise<{ initialNumber: number; updatedNumber: number }> {
    const initialNumber = 0;
    const updatedNumber = 0;
    return { initialNumber, updatedNumber };
  }

  /**
   * Adds a timestamped comment to the first post and returns the posted comment.
   */
  async addCommentToPost(): Promise<string> {
    return "";
  }

  /**
 * Deletes the first post on the Buzz page and returns the confirmation message.
 */
  public async delete(): Promise<string> {
    return "";
  }
}
