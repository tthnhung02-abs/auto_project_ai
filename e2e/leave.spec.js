// @ts-check
const { test, expect } = require('@playwright/test');
const { LeavePage } = require('./leave-page');

/** @type {LeavePage} */
let app;

test.beforeEach(async ({ page }) => {
  app = new LeavePage(page);
  await app.goto();
});

test.describe('Giao diện ban đầu', () => {
  test('hiển thị giá trị mặc định và chưa có kết quả', async ({ page }) => {
    await expect(page).toHaveTitle('Tính ngày nghỉ phép');
    await expect(app.baseDays).toHaveValue('12');
    await expect(app.yearsService).toHaveValue('0');
    await expect(app.usedDays).toHaveValue('0');
    await expect(app.startDate).toHaveValue('');
    await expect(app.endDate).toHaveValue('');
    await expect(app.result).toBeHidden();
    await expect(app.error).toBeHidden();
  });
});

test.describe('Tính số ngày phép', () => {
  const cases = [
    {
      name: 'một tuần làm việc T2-T6',
      input: { start: '2026-12-14', end: '2026-12-18' },
      expected: { total: 5, weekend: 0, holiday: 0, leave: 5, remaining: 7 }
    },
    {
      name: 'trừ thứ Bảy và Chủ nhật',
      input: { start: '2026-12-14', end: '2026-12-20' },
      expected: { total: 7, weekend: 2, holiday: 0, leave: 5 }
    },
    {
      name: 'thứ Bảy là ngày làm việc',
      input: { start: '2026-12-14', end: '2026-12-20', workSaturday: true },
      expected: { total: 7, weekend: 1, leave: 6 }
    },
    {
      name: 'chỉ nghỉ cuối tuần thì không mất ngày phép',
      input: { start: '2026-12-19', end: '2026-12-20' },
      expected: { total: 2, weekend: 2, leave: 0, remaining: 12 }
    },
    {
      name: 'tự trừ lễ 30/4 và 1/5',
      input: { start: '2026-04-27', end: '2026-05-01' },
      expected: { total: 5, holiday: 2, leave: 3 }
    },
    {
      name: 'tự trừ Tết Dương lịch 1/1',
      input: { start: '2027-01-01', end: '2027-01-01' },
      expected: { total: 1, holiday: 1, leave: 0 }
    },
    {
      name: 'tự trừ Quốc khánh 2/9',
      input: { start: '2026-08-31', end: '2026-09-04' },
      expected: { holiday: 1, leave: 4 }
    },
    {
      name: 'trừ ngày lễ bổ sung nhập tay',
      input: { start: '2027-02-01', end: '2027-02-12', holidays: '2027-02-05, 2027-02-08\n2027-02-09' },
      expected: { total: 12, weekend: 2, holiday: 3, leave: 7 }
    },
    {
      name: 'bỏ qua ngày lễ nhập sai định dạng',
      input: { start: '2026-12-14', end: '2026-12-18', holidays: 'abc, 16/12/2026' },
      expected: { holiday: 0, leave: 5 }
    },
    {
      name: 'nghỉ nửa ngày trong một ngày',
      input: { start: '2026-12-15', end: '2026-12-15', startHalf: true },
      expected: { total: 1, leave: 0.5, remaining: 11.5 }
    },
    {
      name: 'nửa ngày đầu và nửa ngày cuối',
      input: { start: '2026-12-14', end: '2026-12-16', startHalf: true, endHalf: true },
      expected: { total: 3, leave: 2 }
    },
    {
      name: 'nửa ngày rơi vào cuối tuần thì không trừ thêm',
      input: { start: '2026-12-14', end: '2026-12-19', endHalf: true },
      expected: { weekend: 1, leave: 5 }
    }
  ];

  for (const c of cases) {
    test(c.name, async () => {
      await app.calculate(c.input);
      await app.expectResult(c.expected);
    });
  }
});

test.describe('Quỹ phép năm', () => {
  const seniority = [
    { years: 4, allowance: 12 },
    { years: 5, allowance: 13 },
    { years: 10, allowance: 14 },
    { years: 14, allowance: 14 }
  ];
  for (const s of seniority) {
    test(`${s.years} năm làm việc được ${s.allowance} ngày phép`, async () => {
      await app.calculate({ years: s.years, start: '2026-12-14', end: '2026-12-14' });
      await app.expectResult({ allowance: s.allowance, remaining: s.allowance - 1 });
    });
  }

  test('đủ phép khi nghỉ vừa hết số ngày còn lại', async () => {
    await app.calculate({ used: 7, start: '2026-12-14', end: '2026-12-18' });
    await app.expectResult({ leave: 5, remaining: 0 });
    await expect(app.status).toHaveAttribute('data-state', 'ok');
    await expect(app.status).toHaveText('Đủ ngày phép.');
  });

  test('cảnh báo khi vượt quá số ngày phép', async () => {
    await app.calculate({ used: 5, start: '2026-12-14', end: '2026-12-25' });
    await app.expectResult({ leave: 10, remaining: -3 });
    await expect(app.status).toHaveAttribute('data-state', 'over');
    await expect(app.status).toHaveText('Vượt quá số ngày phép 3 ngày.');
  });

  test('phép cơ bản tuỳ chỉnh (14 ngày)', async () => {
    await app.calculate({ base: 14, start: '2026-12-14', end: '2026-12-18' });
    await app.expectResult({ allowance: 14, remaining: 9 });
  });
});

test.describe('Kiểm tra dữ liệu nhập', () => {
  test('báo lỗi khi chưa nhập ngày', async () => {
    await app.calcBtn.click();
    await expect(app.error).toBeVisible();
    await expect(app.error).toHaveText('Vui lòng nhập ngày bắt đầu và ngày kết thúc hợp lệ.');
    await expect(app.result).toBeHidden();
  });

  test('báo lỗi khi thiếu ngày kết thúc', async () => {
    await app.calculate({ start: '2026-12-14' });
    await expect(app.error).toHaveText('Vui lòng nhập ngày bắt đầu và ngày kết thúc hợp lệ.');
  });

  test('báo lỗi khi ngày kết thúc trước ngày bắt đầu', async () => {
    await app.calculate({ start: '2026-12-18', end: '2026-12-14' });
    await expect(app.error).toHaveText('Ngày kết thúc phải sau hoặc bằng ngày bắt đầu.');
    await expect(app.result).toBeHidden();
  });

  test('sửa lỗi xong thì kết quả hiện lại và lỗi biến mất', async () => {
    await app.calculate({ start: '2026-12-18', end: '2026-12-14' });
    await expect(app.error).toBeVisible();
    await app.calculate({ start: '2026-12-14', end: '2026-12-18' });
    await app.expectResult({ leave: 5 });
  });
});

test.describe('Nhập lại', () => {
  test('nút Nhập lại xoá form và ẩn kết quả', async () => {
    await app.calculate({ used: 3, start: '2026-12-14', end: '2026-12-18', startHalf: true });
    await expect(app.result).toBeVisible();
    await app.resetBtn.click();
    await expect(app.result).toBeHidden();
    await expect(app.startDate).toHaveValue('');
    await expect(app.endDate).toHaveValue('');
    await expect(app.usedDays).toHaveValue('0');
    await expect(app.startHalf).not.toBeChecked();
  });

  test('bấm Enter trong ô nhập cũng tính kết quả', async () => {
    await app.startDate.fill('2026-12-14');
    await app.endDate.fill('2026-12-18');
    await app.usedDays.press('Enter');
    await app.expectResult({ leave: 5 });
  });
});
