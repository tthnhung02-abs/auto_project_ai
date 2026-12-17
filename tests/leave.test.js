const test = require('node:test');
const assert = require('node:assert');
const Leave = require('../src/leave.js');

test('trừ cuối tuần (T2 14/12/2026 -> CN 20/12/2026)', () => {
  const r = Leave.calculateLeave({ startDate: '2026-12-14', endDate: '2026-12-20' });
  assert.strictEqual(r.ok, true);
  assert.strictEqual(r.totalDays, 7);
  assert.strictEqual(r.weekendDays, 2);
  assert.strictEqual(r.leaveDays, 5);
});

test('thứ Bảy là ngày làm việc', () => {
  const r = Leave.calculateLeave({ startDate: '2026-12-14', endDate: '2026-12-20', workSaturday: true });
  assert.strictEqual(r.leaveDays, 6);
});

test('trừ ngày lễ cố định 30/4 và 1/5/2026', () => {
  const r = Leave.calculateLeave({ startDate: '2026-04-29', endDate: '2026-05-01' });
  assert.strictEqual(r.holidayDays, 2);
  assert.strictEqual(r.leaveDays, 1);
});

test('ngày lễ bổ sung', () => {
  const r = Leave.calculateLeave({ startDate: '2026-12-14', endDate: '2026-12-18', holidays: ['2026-12-16'] });
  assert.strictEqual(r.leaveDays, 4);
});

test('nửa ngày', () => {
  assert.strictEqual(Leave.calculateLeave({ startDate: '2026-12-14', endDate: '2026-12-14', startHalf: true }).leaveDays, 0.5);
  assert.strictEqual(Leave.calculateLeave({ startDate: '2026-12-14', endDate: '2026-12-16', startHalf: true, endHalf: true }).leaveDays, 2);
});

test('lỗi khi ngày kết thúc trước ngày bắt đầu hoặc thiếu ngày', () => {
  assert.strictEqual(Leave.calculateLeave({ startDate: '2026-12-16', endDate: '2026-12-14' }).ok, false);
  assert.strictEqual(Leave.calculateLeave({ startDate: '', endDate: '2026-12-14' }).ok, false);
  assert.strictEqual(Leave.calculateLeave({ startDate: '2026-02-30', endDate: '2026-03-01' }).ok, false);
});

test('phép năm theo thâm niên', () => {
  assert.strictEqual(Leave.annualAllowance(12, 4), 12);
  assert.strictEqual(Leave.annualAllowance(12, 5), 13);
  assert.strictEqual(Leave.annualAllowance(12, 11), 14);
});

test('parseHolidayList bỏ qua giá trị sai', () => {
  assert.deepStrictEqual(Leave.parseHolidayList('2027-02-05, abc\n2027-02-08'), ['2027-02-05', '2027-02-08']);
});
