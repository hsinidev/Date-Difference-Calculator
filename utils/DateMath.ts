
export interface DateDifference {
    years: number;
    months: number;
    days: number;
    totalDays: number;
    totalWeeks: number;
    totalHours: number;
}

export const calculateDateDifference = (
    startDate: Date,
    endDate: Date,
    includeEndDate: boolean
): DateDifference | null => {
    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime()) || startDate > endDate) {
        return null;
    }

    // Adjust end date if 'include' is checked
    const finalEndDate = new Date(endDate);
    if (includeEndDate) {
        finalEndDate.setDate(finalEndDate.getDate() + 1);
    }

    // --- Simple Total Calculations (from millisecond difference) ---
    const diffTime = finalEndDate.getTime() - startDate.getTime();
    if (diffTime < 0) return null;

    const totalDays = diffTime / (1000 * 60 * 60 * 24);
    const totalWeeks = totalDays / 7;
    const totalHours = diffTime / (1000 * 60 * 60);

    // --- Complex Year/Month/Day Calculation ---
    let tempStartDate = new Date(startDate);

    let years = finalEndDate.getFullYear() - tempStartDate.getFullYear();
    let months = finalEndDate.getMonth() - tempStartDate.getMonth();
    let days = finalEndDate.getDate() - tempStartDate.getDate();

    if (days < 0) {
        months--;
        // Get the last day of the previous month for the start date
        const lastDayOfPrevMonth = new Date(
            finalEndDate.getFullYear(),
            finalEndDate.getMonth(),
            0
        ).getDate();
        days += lastDayOfPrevMonth;
    }

    if (months < 0) {
        years--;
        months += 12;
    }
    
    // Edge case correction: If start date is later in the month than end date,
    // we might have a full month but a negative day difference.
    // Example: Jan 31 to Feb 28 is 0 months, 28 days, not -1 months.
    // The logic above handles this by borrowing.

    return {
        years,
        months,
        days,
        totalDays: Math.floor(totalDays),
        totalWeeks: parseFloat(totalWeeks.toFixed(2)),
        totalHours: Math.floor(totalHours),
    };
};
