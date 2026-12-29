import type { DateRange } from '../types/calendar';

export const formatDate = (date: Date, format: string): string => {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();

  return format
    .replace('YYYY', String(year))
    .replace('MM', String(month).padStart(2, '0'))
    .replace('M', String(month))
    .replace('DD', String(day).padStart(2, '0'))
    .replace('D', String(day));
}

export const toDateString = (date: Date): string => {
  return formatDate(date, 'YYYY-MM-DD');
}

export const getDecadeRange = (date: Date): DateRange => {
  const year = date.getFullYear();
  const decadeStart = Math.floor(year / 10) * 10;
  return {
    start: new Date(decadeStart, 0, 1),
    end: new Date(decadeStart + 9, 11, 31),
  };
}

export const getWeekRange = (date: Date): DateRange => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day;
  const start = new Date(d.setDate(diff));
  const end = new Date(d.setDate(d.getDate() + 6));
  return { start, end };
}

export const getDaysInMonth = (year: number, month: number): number => {
  return new Date(year, month + 1, 0).getDate();
}

export const getMonthCalendarDays = (year: number, month: number): Date[] => {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startPadding = firstDay.getDay();
  const endPadding = 6 - lastDay.getDay();

  const days: Date[] = [];

  for (let i = startPadding - 1; i >= 0; i--) {
    days.push(new Date(year, month, -i));
  }

  for (let i = 1; i <= lastDay.getDate(); i++) {
    days.push(new Date(year, month, i));
  }

  for (let i = 1; i <= endPadding; i++) {
    days.push(new Date(year, month + 1, i));
  }

  return days;
}

export const isSameDay = (a: Date, b: Date): boolean => {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export const addMonths = (date: Date, months: number): Date => {
  const d = new Date(date);
  d.setMonth(d.getMonth() + months, 1);
  d.setDate(Math.min(date.getDate(), getDaysInMonth(d.getFullYear(), d.getMonth())));
  return d;
}

export const addDays = (date: Date, days: number): Date => {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}
