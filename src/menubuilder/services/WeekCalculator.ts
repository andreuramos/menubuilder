const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Computes the ISO-8601 week number (weeks start on monday, week 1 is the one
 * containing the first thursday of the year).
 */
export class WeekCalculator
{
    public execute(date?: Date): number
    {
        return WeekCalculator.isoThursday(date || new Date()).week;
    }

    public year(date?: Date): number
    {
        return WeekCalculator.isoThursday(date || new Date()).year;
    }

    private static isoThursday(date: Date): {year: number, week: number}
    {
        // work in UTC from the local calendar day so DST/timezones don't matter
        const day = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
        const weekday = day.getUTCDay() || 7;
        day.setUTCDate(day.getUTCDate() + 4 - weekday);
        const year = day.getUTCFullYear();
        const yearStart = Date.UTC(year, 0, 1);
        const week = Math.ceil(((day.getTime() - yearStart) / DAY_MS + 1) / 7);

        return {year, week};
    }
}
