import defaultImg from '../assets/default.jpg';
import winterImg from '../assets/winter.jpg';
import springImg from '../assets/spring.jpg';
import summerImg from '../assets/summer.jpg';
import autumnImg from '../assets/autumn.jpg';
import easterImg from '../assets/easter.jpg';
import halloweenImg from '../assets/halloween.jpg';
import july4thImg from '../assets/july-fourth.jpg';
import laborDayImg from '../assets/labor-day.jpg';
import memorialDayImg from '../assets/memorial-day.jpg';
import newYearImg from '../assets/new-year.jpg';
import thanksgivingImg from '../assets/thanksgiving.jpg';
import holidayImg from '../assets/happy-holidays.jpg';
import stPatricksDayImg from '../assets/st-patricks-day.jpg';
import valentinesImg from '../assets/valentines-day.jpg';
import dayjs from 'dayjs';

const HOLIDAY_WINDOW_DAYS = 3;

function getEasterDate(year) {
	const a = year % 19;
	const b = Math.floor(year / 100);
	const c = year % 100;
	const d = Math.floor(b / 4);
	const e = b % 4;
	const f = Math.floor((b + 8) / 25);
	const g = Math.floor((b - f + 1) / 3);
	const h = (19 * a + b - d - g + 15) % 30;
	const i = Math.floor(c / 4);
	const k = c % 4;
	const l = (32 + 2 * e + 2 * i - h - k) % 7;
	const m = Math.floor((a + 11 * h + 22 * l) / 451);
	const month = Math.floor((h + l - 7 * m + 114) / 31);
	const day = ((h + l - 7 * m + 114) % 31) + 1;
	return dayjs(new Date(year, month - 1, day));
}

function getNthWeekdayOfMonth(year, month, weekday, nth) {
	if (nth > 0) {
		const first = dayjs(new Date(year, month - 1, 1));
		const diff = (weekday - first.day() + 7) % 7;
		return first.add(diff + (nth - 1) * 7, 'day');
	} else if (nth === -1) {
		const last = dayjs(new Date(year, month, 0));
		const diff = (last.day() - weekday + 7) % 7;
		return last.subtract(diff, 'day');
	}
}

function isNear(date, target, windowDays) {
	const diff = Math.abs(date.diff(target, 'day'));
	return diff <= windowDays;
}

function getSeasonalKey(date = dayjs()) {
	const d = dayjs(date);
	const year = d.year();
	const month = d.month() + 1;
	const day = d.date();
	const W = HOLIDAY_WINDOW_DAYS;

	const fixedHolidays = [
		{ target: dayjs(new Date(year, 0, 1)), image: 'new_year' }, // Jan 1
		{ target: dayjs(new Date(year, 1, 14)), image: 'valentines_day' }, // Feb 14
		{ target: dayjs(new Date(year, 2, 17)), image: 'st_patricks_day' }, // Mar 17
		{ target: dayjs(new Date(year, 6, 4)), image: 'july_4th' }, // Jul 4
		{ target: dayjs(new Date(year, 9, 31)), image: 'halloween' }, // Oct 31
		{ target: dayjs(new Date(year, 11, 24)), image: 'christmas' }, // Dec 24
	];

	for (const { target, image } of fixedHolidays) {
		if (isNear(d, target, W)) return image;
	}

	const easter = getEasterDate(year);
	const memorialDay = getNthWeekdayOfMonth(year, 5, 1, -1);
	const laborDay = getNthWeekdayOfMonth(year, 9, 1, 1);
	const thanksgiving = getNthWeekdayOfMonth(year, 11, 4, 4);

	const floatingHolidays = [
		{ target: easter, image: 'easter' },
		{ target: memorialDay, image: 'memorial_day' },
		{ target: laborDay, image: 'labor_day' },
		{ target: thanksgiving, image: 'thanksgiving' },
	];

	for (const { target, image } of floatingHolidays) {
		if (isNear(d, target, W)) return image;
	}

	const mmdd = month * 100 + day;
	if (mmdd >= 1221 || mmdd <= 319) return 'winter';
	if (mmdd >= 320 && mmdd <= 620) return 'spring';
	if (mmdd >= 621 && mmdd <= 921) return 'summer';
	if (mmdd >= 922 && mmdd <= 1220) return 'autumn';

	return 'default';
}

const IMAGE_FILES = {
	default: defaultImg,
	winter: winterImg,
	spring: springImg,
	summer: summerImg,
	autumn: autumnImg,
	easter: easterImg,
	halloween: halloweenImg,
	july_4th: july4thImg,
	labor_day: laborDayImg,
	memorial_day: memorialDayImg,
	new_year: newYearImg,
	thanksgiving: thanksgivingImg,
	christmas: holidayImg,
	st_patricks_day: stPatricksDayImg,
	valentines_day: valentinesImg,
};

export function getSeasonalImageFile(date = dayjs()) {
	const key = getSeasonalKey(date);
	return IMAGE_FILES[key] ?? IMAGE_FILES.default;
}

const GREETINGS = {
	default: "Welcome to Let's Do Something.net!",
	winter: 'Happy Winter Wonderland!',
	spring: 'Spring has Sprung!',
	summer: 'Beach Time!',
	autumn: 'Happy Fall!',
	easter: 'Happy Easter!',
	halloween: 'Happy Halloween!',
	july_4th: 'Happy 4th of July!',
	labor_day: 'Happy Labor Day!',
	memorial_day: 'Happy Memorial Day!',
	new_year: 'Happy New Year!',
	thanksgiving: 'Happy Thanksgiving!',
	christmas: 'Happy Holidays!',
	st_patricks_day: "Happy St. Patrick's Day!",
	valentines_day: "Happy Valentine's Day!",
};

export function getSeasonalGreeting(date = dayjs()) {
	const key = getSeasonalKey(date);
	return GREETINGS[key] ?? '';
}
