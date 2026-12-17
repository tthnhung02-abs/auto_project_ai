/**
 * Logic tính ngày nghỉ phép (dùng được cả trên trình duyệt và Node.js).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.Leave = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Ngày lễ dương lịch cố định ở Việt Nam (MM-DD). Ngày lễ âm lịch (Tết, Giỗ Tổ)
  // thay đổi mỗi năm nên người dùng tự thêm.
  var FIXED_HOLIDAYS = ['01-01', '04-30', '05-01', '09-02'];

  function pad(n) {
    return (n < 10 ? '0' : '') + n;
  }

  /** Chuyển chuỗi 'YYYY-MM-DD' thành Date (giờ địa phương, 00:00). */
  function parseDate(str) {
    if (typeof str !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(str)) return null;
    var parts = str.split('-').map(Number);
    var d = new Date(parts[0], parts[1] - 1, parts[2]);
    if (d.getFullYear() !== parts[0] || d.getMonth() !== parts[1] - 1 || d.getDate() !== parts[2]) {
      return null;
    }
    return d;
  }

  function formatDate(d) {
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  function isWeekend(d, includeSaturday) {
    var day = d.getDay();
    return day === 0 || (!includeSaturday && day === 6);
  }

  function isHoliday(d, customHolidays) {
    var md = pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    if (FIXED_HOLIDAYS.indexOf(md) !== -1) return true;
    return (customHolidays || []).indexOf(formatDate(d)) !== -1;
  }

  /**
   * Số ngày phép năm theo thâm niên: phép cơ bản + 1 ngày cho mỗi 5 năm làm việc.
   */
  function annualAllowance(baseDays, yearsOfService) {
    var base = Number(baseDays) || 0;
    var years = Math.max(0, Number(yearsOfService) || 0);
    return base + Math.floor(years / 5);
  }

  /**
   * Tính số ngày nghỉ phép cần dùng giữa hai ngày (tính cả hai đầu).
   * options:
   *   startDate, endDate: 'YYYY-MM-DD'
   *   startHalf: true nếu ngày bắt đầu chỉ nghỉ buổi chiều (nửa ngày)
   *   endHalf: true nếu ngày kết thúc chỉ nghỉ buổi sáng (nửa ngày)
   *   workSaturday: true nếu thứ Bảy là ngày làm việc
   *   holidays: mảng 'YYYY-MM-DD' ngày lễ bổ sung
   * Trả về { ok, error?, totalDays, leaveDays, weekendDays, holidayDays, dates }
   */
  function calculateLeave(options) {
    var opts = options || {};
    var start = parseDate(opts.startDate);
    var end = parseDate(opts.endDate);
    if (!start || !end) return { ok: false, error: 'Vui lòng nhập ngày bắt đầu và ngày kết thúc hợp lệ.' };
    if (end < start) return { ok: false, error: 'Ngày kết thúc phải sau hoặc bằng ngày bắt đầu.' };

    var totalDays = 0;
    var weekendDays = 0;
    var holidayDays = 0;
    var dates = [];
    var cur = new Date(start);
    while (cur <= end) {
      totalDays++;
      if (isWeekend(cur, opts.workSaturday)) {
        weekendDays++;
      } else if (isHoliday(cur, opts.holidays)) {
        holidayDays++;
      } else {
        dates.push(formatDate(cur));
      }
      cur.setDate(cur.getDate() + 1);
    }

    var leaveDays = dates.length;
    var startKey = formatDate(start);
    var endKey = formatDate(end);
    if (startKey === endKey) {
      if ((opts.startHalf || opts.endHalf) && leaveDays === 1) leaveDays = 0.5;
    } else {
      if (opts.startHalf && dates.indexOf(startKey) !== -1) leaveDays -= 0.5;
      if (opts.endHalf && dates.indexOf(endKey) !== -1) leaveDays -= 0.5;
    }

    return {
      ok: true,
      totalDays: totalDays,
      leaveDays: leaveDays,
      weekendDays: weekendDays,
      holidayDays: holidayDays,
      dates: dates
    };
  }

  /** Chuỗi ngày lễ nhập tay (cách nhau bởi dấu phẩy / xuống dòng) -> mảng hợp lệ. */
  function parseHolidayList(text) {
    return String(text || '')
      .split(/[\s,;]+/)
      .filter(function (s) { return parseDate(s) !== null; });
  }

  return {
    FIXED_HOLIDAYS: FIXED_HOLIDAYS,
    parseDate: parseDate,
    formatDate: formatDate,
    annualAllowance: annualAllowance,
    calculateLeave: calculateLeave,
    parseHolidayList: parseHolidayList
  };
});
