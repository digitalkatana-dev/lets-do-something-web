import { jwtDecode } from 'jwt-decode';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(customParseFormat);

export const DEFAULT_TIME = '12:00';

export const isTokenExpired = (token) => {
  if (!token) return true;

  try {
    const { exp } = jwtDecode(token);
    if (typeof exp !== 'number') return true;
    return Date.now() >= exp * 1000;
  } catch {
    return true;
  }
};

export const getMonth = (month = dayjs().month()) => {
  const year = dayjs().year();
  const firstDayOfTheMonth = dayjs(new Date(year, month, 1)).day();
  const totalDaysInMonth = dayjs(new Date(year, month + 1, 0)).date();
  let currentMonthCount = 0 - firstDayOfTheMonth;
  const numRows = Math.ceil((totalDaysInMonth + firstDayOfTheMonth) / 7); // Calculate the number of rows needed
  const daysMatrix = new Array(numRows).fill([]).map(() => {
    return new Array(7).fill(null).map(() => {
      currentMonthCount++;
      return dayjs(new Date(year, month, currentMonthCount)).toString();
    });
  });
  return daysMatrix;
};

export const toTimeValue = (time) => {
  if (!time) return DEFAULT_TIME;

  const match = time.match(/^(\d{1,2}):(\d{2})\s*([ap]m)?$/i);
  if (match) {
    const [, h, m, period] = match;
    const hour = period
      ? (Number(h) % 12) + (period.toLowerCase() === 'pm' ? 12 : 0)
      : Number(h);
    return `${String(hour).padStart(2, '0')}:${m}`;
  }

  const parsed = dayjs(time);
  return parsed.isValid() ? parsed.format('HH:mm') : DEFAULT_TIME;
};

export const getDayClass = (day, daySelected) => {
  const format = 'MM-DD-YY';
  const nowDay = dayjs(new Date()).format(format);
  const currDay = dayjs(day).format(format);
  const slcDay = daySelected && dayjs(daySelected).format(format);
  if (nowDay === currDay) {
    return 'today';
  } else if (currDay === slcDay) {
    return 'selected-day';
  } else {
    return '';
  }
};

export const getCurrentDayClass = (day) => {
  return dayjs(day).format('MM-DD-YY') === dayjs(new Date()).format('MM-DD-YY')
    ? 'today'
    : '';
};

export const guestListEvents = (allEvents, errorHandler) => {
  let errors = {};
  let formattedEvents = [];

  try {
    const monthEvents = allEvents?.filter(
      (item) =>
        dayjs(item.date).month() === dayjs().month() &&
        dayjs(item.date).year() === dayjs().year(),
    );
    monthEvents?.forEach((event) => {
      formattedEvents.push({
        _id: event._id,
        details: `${event.type} @ ${event.location} on ${event.date}`,
        confirmedGuests: event.attendees,
      });
    });
    return formattedEvents;
  } catch (err) {
    errors.event = 'Error getting events';
    errorHandler(errors);
  }
};

export const tagStyle = (item) => {
  const data = {
    width: 20,
    height: 20,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: `${item}`,
    borderRadius: '100%',
    color: 'whitesmoke',
  };

  return data;
};

export const arrayMatch = (arr1, arr2) => {
  if (arr1.length !== arr2.length) {
    return false;
  }

  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) {
      return false;
    }
  }

  return true;
};

export const buildCreateData = ({
  daySelected,
  isPublic,
  rsvpOpen,
  eventType,
  eventTypeInput,
  eventTime,
  eventLoc,
  eventNote,
  selectedLabel,
  invitedGuests,
}) => ({
  date: dayjs(daySelected).format('M/DD/YYYY'),
  isPublic,
  ...(isPublic && { rsvpOpen }),
  type: eventType.toLowerCase() === 'other' ? eventTypeInput : eventType,
  time: eventTime,
  location: eventLoc,
  notes: eventNote,
  label: selectedLabel,
  invitedGuests,
});

export const buildUpdateData = ({
  selectedEvent,
  isPublic,
  rsvpOpen,
  eventType,
  eventTypeInput,
  eventTime,
  eventLoc,
  eventNote,
  selectedLabel,
  invitedGuests,
}) => ({
  eventId: selectedEvent._id,
  ...(isPublic !== selectedEvent.isPublic && { isPublic }),
  ...(rsvpOpen !== selectedEvent.rsvpOpen && { rsvpOpen }),
  ...(eventType !== selectedEvent.type && {
    type: eventType === 'other' ? eventTypeInput : eventType,
  }),
  ...(eventTime !== selectedEvent.time && { time: eventTime }),
  ...(eventLoc !== selectedEvent.location && { location: eventLoc }),
  ...(eventNote !== selectedEvent.notes && { notes: eventNote }),
  ...(selectedLabel !== selectedEvent.label && { label: selectedLabel }),
  ...(!arrayMatch(invitedGuests, selectedEvent.invitedGuests) && {
    invitedGuests,
  }),
});

export const buildRsvpStatusData = ({ selectedEvent, rsvpOpen }) => ({
  eventId: selectedEvent._id,
  rsvpOpen,
});

export const buildRsvpData = ({ selectedEvent, headcount, cancel }) => ({
  eventId: selectedEvent._id,
  headcount,
  ...(cancel && { cancel: true }),
});

export const objectMatch = (obj1, obj2) => {
  const sortedKeys1 = Object.keys(obj1).sort();
  const sortedKeys2 = Object.keys(obj2).sort();

  if (sortedKeys1.length !== sortedKeys2.length) {
    return false;
  }

  for (let i = 0; i < sortedKeys1.length; i++) {
    const key1 = sortedKeys1[i];
    const key2 = sortedKeys2[i];

    if (key1 !== key2) {
      return false;
    }

    const val1 = obj1[key1];
    const val2 = obj2[key2];

    if (val1 && typeof val1 === 'object' && val2 && typeof val2 === 'object') {
      if (!objectMatch(val1, val2)) {
        return false;
      }
    } else if (val1 !== val2) {
      return false;
    }
  }

  return true;
};

export const handleDateSort = (array) => {
  let newArray = [];

  array?.forEach((item) => {
    newArray.push({
      ...item,
      date: new Date(item.date),
    });
  });

  let sorted = newArray.sort((a, b) => b.date - a.date);

  sorted.forEach((item) => {
    item.date = dayjs(item.date).format('MM/DD/YYYY');
    return item;
  });

  return sorted;
};

export const getBackgroundColor = (colorName, opacity) => {
  const tempElement = document.createElement('div');
  tempElement.style.color = colorName;
  document.body.appendChild(tempElement);

  const computedColor = window.getComputedStyle(tempElement).color;
  const rgbaValues = computedColor.match(/\d+/g).map(Number);

  document.body.removeChild(tempElement);

  let background;
  if (opacity) {
    background = `rgba(${rgbaValues[0]}, ${rgbaValues[1]}, ${rgbaValues[2]}, ${opacity})`;
  } else {
    background = `rgba(${rgbaValues[0]}, ${rgbaValues[1]}, ${rgbaValues[2]}, 0.2)`;
  }

  return background;
};

export const filterDayEvents = ({ allEvents, date }) => {
  if (!allEvents) return [];
  const events = allEvents?.filter(
    (event) =>
      dayjs(event.date).format('MM-DD-YY') === dayjs(date).format('MM-DD-YY'),
  );
  return events ?? [];
};

export const to12Hour = (time) =>
  time ? dayjs(time, 'HH:mm').format('h:mm A') : '';

const clean = (value) =>
  String(value ?? '')
    .trim()
    .toLowerCase();
const digitsOnly = (value) =>
  String(value ?? '')
    .replace(/\D/g, '')
    .slice(-10);

// export const createDisplayList = ({ invitedGuests = [], allUsers = [] }) => {
//   const invited = new Set(invitedGuests.map(clean));
//   const invitedPhones = new Set(
//     invitedGuests.map(digitsOnly).filter((d) => d.length >= 7),
//   );

//   return allUsers.filter((user) => {
//     const email = clean(user.email);
//     const phone = digitsOnly(user.phone);

//     return (
//       invited.has(clean(user._id)) ||
//       (email && invited.has(email)) ||
//       (phone.length >= 7 && invitedPhones.has(phone))
//     );
//   });
// };

export const createDisplayList = ({ invitedGuests = [], allUsers = [] }) => {
  const invited = new Set(invitedGuests.map(clean));
  const invitedPhones = new Set(
    invitedGuests.map(digitsOnly).filter((d) => d.length >= 7),
  );

  // Every identifier that belongs to a known user
  const userKeys = new Set();
  const userPhones = new Set();

  const matchedUsers = allUsers.filter((user) => {
    const id = clean(user._id);
    const email = clean(user.email);
    const phone = digitsOnly(user.phone);
    const hasPhone = phone.length >= 7;

    if (id) userKeys.add(id);
    if (email) userKeys.add(email);
    if (hasPhone) userPhones.add(phone);

    return (
      invited.has(id) ||
      (email && invited.has(email)) ||
      (hasPhone && invitedPhones.has(phone))
    );
  });

  // Invited entries that don't match any user, returned exactly as stored
  const unmatchedGuests = invitedGuests.filter((guest) => {
    const key = clean(guest);
    const phone = digitsOnly(guest);
    return (
      key && !userKeys.has(key) && !(phone.length >= 7 && userPhones.has(phone))
    );
  });

  return [...matchedUsers, ...unmatchedGuests];
};

export const isUserAttending = (event, user) =>
  Boolean(user?._id && event?.attendees?.some(({ _id }) => _id === user._id));

// export const thirdSunday = (year, month) => {
// 	const date = new Date(year, month, 1, 12);
// 	let weekday = date.getDay();
// 	let dayDiff = weekday === 0 ? 14 : weekday + 7;
// 	return date.setDate(date.getDate() - dayDiff);
// };

// export const alreadyAttending = (eventsAttending, selectedEvent) => {
// 	const res = eventsAttending?.find((item) => item._id === selectedEvent?._id);
// 	return res;
// };

// export const base64Encode = (file, callback) => {
// 	const reader = new FileReader();
// 	if (file) {
// 		reader.readAsDataURL(file);
// 		reader.onload = () => {
// 			callback(reader.result);
// 		};
// 		reader.onerror = (err) => {
// 			console.log('Error:', err);
// 		};
// 	}
// };
