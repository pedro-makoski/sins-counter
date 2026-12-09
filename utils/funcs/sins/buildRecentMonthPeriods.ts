export interface CalendarMonthPeriod {
  year: number;
  monthIndex: number;
}

const JANUARY_MONTH_INDEX = 0;
const DECEMBER_MONTH_INDEX = 11;

function stepToPreviousMonth(period: CalendarMonthPeriod): CalendarMonthPeriod {
  if (period.monthIndex === JANUARY_MONTH_INDEX) {
    return {
      year: period.year - 1,
      monthIndex: DECEMBER_MONTH_INDEX,
    };
  }

  return {
    year: period.year,
    monthIndex: period.monthIndex - 1,
  };
}

export function buildRecentMonthPeriods(
  referenceDate: Date,
  monthsCount: number,
): CalendarMonthPeriod[] {
  if (monthsCount <= 0) {
    return [];
  }

  const reversedPeriods: CalendarMonthPeriod[] = [];
  let currentPeriod: CalendarMonthPeriod = {
    year: referenceDate.getFullYear(),
    monthIndex: referenceDate.getMonth(),
  };

  for (let step = 0; step < monthsCount; step += 1) {
    reversedPeriods.push(currentPeriod);
    currentPeriod = stepToPreviousMonth(currentPeriod);
  }

  return reversedPeriods.reverse();
}
