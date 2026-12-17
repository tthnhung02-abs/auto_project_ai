(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };

  function render() {
    var allowance = Leave.annualAllowance($('base-days').value, $('years-service').value);
    var used = Number($('used-days').value) || 0;
    var result = Leave.calculateLeave({
      startDate: $('start-date').value,
      endDate: $('end-date').value,
      startHalf: $('start-half').checked,
      endHalf: $('end-half').checked,
      workSaturday: $('work-saturday').checked,
      holidays: Leave.parseHolidayList($('holidays').value)
    });

    var errorEl = $('error');
    var resultEl = $('result');
    if (!result.ok) {
      errorEl.textContent = result.error;
      errorEl.hidden = false;
      resultEl.hidden = true;
      return;
    }
    errorEl.hidden = true;
    resultEl.hidden = false;

    var remaining = allowance - used - result.leaveDays;
    $('out-total').textContent = result.totalDays;
    $('out-weekend').textContent = result.weekendDays;
    $('out-holiday').textContent = result.holidayDays;
    $('out-leave').textContent = result.leaveDays;
    $('out-allowance').textContent = allowance;
    $('out-remaining').textContent = remaining;

    var status = $('status');
    if (remaining < 0) {
      status.textContent = 'Vượt quá số ngày phép ' + Math.abs(remaining) + ' ngày.';
      status.className = 'status status--over';
      status.dataset.state = 'over';
    } else {
      status.textContent = 'Đủ ngày phép.';
      status.className = 'status status--ok';
      status.dataset.state = 'ok';
    }
  }

  $('leave-form').addEventListener('submit', function (e) {
    e.preventDefault();
    render();
  });
  $('reset-btn').addEventListener('click', function () {
    $('result').hidden = true;
    $('error').hidden = true;
  });
})();
