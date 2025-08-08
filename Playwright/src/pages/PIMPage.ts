import { Page, Locator, expect } from "@playwright/test";
import { assert } from "console";

export default class PIMPage {

  readonly page: Page;
  private PIMLink: Locator;
  private empListbutton: Locator;
  private getEmpId: Locator;
  private fillEmpId: Locator;
  private saveButton: Locator;
  private empList: Locator;
  private addBtn: Locator;
  private inputId: Locator;
  private errorMsg: Locator;

  constructor(page: Page) {

    this.page = page;
    this.errorMsg = page.locator("");
    this.inputId = page.locator("");
    this.addBtn = page.locator("");
    this.empList = page.locator("");
    this.PIMLink = page.locator("");
    this.empListbutton = page.locator("");
    this.getEmpId = page.locator("");
    this.fillEmpId = page.locator("");
    this.saveButton = page.locator("");
  }

  /**
 * Captures an Employee ID from the list, searches for it,
 * and returns the ID for validation.
 *
 * @returns The trimmed Employee ID string.
 */
  async verifyEmp(): Promise<string> {
    return "";
  }

  /**
 * Navigates to the PIM section and returns a trimmed list of employee IDs.
 */
  async getEmpList(): Promise<string[]> {
    return [];
  }

  /**
   * Attempts to create a new employee using an existing Employee ID
   * and returns the validation error message shown.
   *
   * @returns The error message string shown below the Employee ID input.
   */
  async EmpIdError() {
  }
}
