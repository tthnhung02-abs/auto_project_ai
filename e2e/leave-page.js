// Page Object cho màn hình tính ngày nghỉ phép.
const { expect } = require('@playwright/test');

class LeavePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.byId = (id) => page.getByTestId(id);
    this.baseDays = this.byId('base-days');
    this.yearsService = this.byId('years-service');
    this.usedDays = this.byId('used-days');
    this.startDate = this.byId('start-date');
    this.endDate = this.byId('end-date');
    this.startHalf = this.byId('start-half');
    this.endHalf = this.byId('end-half');
    this.workSaturday = this.byId('work-saturday');
    this.holidays = this.byId('holidays');
    this.calcBtn = this.byId('calc-btn');
    this.resetBtn = this.byId('reset-btn');
    this.result = this.byId('result');
    this.error = this.byId('error');
    this.status = this.byId('status');
  }

  async goto() {
    await this.page.goto('./');
    await expect(this.page.getByRole('heading', { name: 'Tính ngày nghỉ phép' })).toBeVisible();
  }

  /**
   * Điền form và bấm Tính.
   * @param {{start?: string, end?: string, base?: number, years?: number, used?: number,
   *          startHalf?: boolean, endHalf?: boolean, workSaturday?: boolean, holidays?: string}} data
   */
  async calculate(data) {
    if (data.base !== undefined) await this.baseDays.fill(String(data.base));
    if (data.years !== undefined) await this.yearsService.fill(String(data.years));
    if (data.used !== undefined) await this.usedDays.fill(String(data.used));
    if (data.start !== undefined) await this.startDate.fill(data.start);
    if (data.end !== undefined) await this.endDate.fill(data.end);
    await this.startHalf.setChecked(!!data.startHalf);
    await this.endHalf.setChecked(!!data.endHalf);
    await this.workSaturday.setChecked(!!data.workSaturday);
    if (data.holidays !== undefined) await this.holidays.fill(data.holidays);
    await this.calcBtn.click();
  }

  /** Kiểm tra các ô kết quả; chỉ so sánh những trường được truyền vào. */
  async expectResult(expected) {
    await expect(this.result).toBeVisible();
    await expect(this.error).toBeHidden();
    const fields = {
      total: 'out-total',
      weekend: 'out-weekend',
      holiday: 'out-holiday',
      leave: 'out-leave',
      allowance: 'out-allowance',
      remaining: 'out-remaining'
    };
    for (const [key, testId] of Object.entries(fields)) {
      if (expected[key] !== undefined) {
        await expect(this.byId(testId), `${testId}`).toHaveText(String(expected[key]));
      }
    }
  }
}

module.exports = { LeavePage };
