import { Locator, Page } from "@playwright/test";
import path from "path";
import LoginPage from "./LoginPage";
const filePath = path.resolve(__dirname, "../../sample_upload.pdf");

export class MyInfoPage {

  readonly page: Page;
  private textinput: Locator;
  private addFile: Locator;
  private contactBtn: Locator;
  private saveBtn: Locator;
  private Myinfo: Locator;

  constructor(page: Page) {

    this.page = page;
    this.textinput = page.locator("");
    this.addFile = page.locator("");
    this.contactBtn = page.locator("");
    this.Myinfo = page.locator("");
    this.saveBtn = page.locator("");
  }

  /**
  * Uploads an attachment with a given comment in the My Info > Contact Details section.
  *
  * @param comnt - A unique comment to associate with the uploaded file.
  * @returns A list of text entries matching the uploaded comments (post-upload).
  */
  async UploadAttachmentInDependent(comnt: string) {
  }
}
