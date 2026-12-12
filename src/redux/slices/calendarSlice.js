import {
  createEntityAdapter,
  createAsyncThunk,
  createSlice,
} from '@reduxjs/toolkit';
import { getUser, updateActiveUser } from './userSlice';
import { getMonth, DEFAULT_TIME } from '../../util/helpers';
import { labelClasses, typeOptions } from '../../util/data';
import dayjs from 'dayjs';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import doSomethingApi from '../../api/doSomethingApi';
dayjs.extend(isSameOrAfter);

export const createEvent = createAsyncThunk(
  'calendar/create_event',
  async (data, { rejectWithValue, dispatch }) => {
    try {
      const res = await doSomethingApi.post('/api/events', data);
      const { userProfile, ...others } = res.data;
      dispatch(updateActiveUser(userProfile));
      return { ...others };
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);

export const getAllEvents = createAsyncThunk(
  'calendar/get_all_events',
  async (_, { rejectWithValue }) => {
    try {
      const res = await doSomethingApi.get('/api/events');
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);

export const getInvitedEvents = createAsyncThunk(
  'calendar/get_invited_events',
  async (data, { rejectWithValue }) => {
    try {
      const res = await doSomethingApi.get(`/api/events/?user=${data}`);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);

export const getSingleEvent = createAsyncThunk(
  'calendar/get_single_event',
  async (eventInfo, { rejectWithValue }) => {
    try {
      const res = await doSomethingApi.get(`/api/events/${eventInfo}`);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);

export const sendReminders = createAsyncThunk(
  'calendar/send_reminders',
  async (eventInfo, { rejectWithValue }) => {
    try {
      const res = await doSomethingApi.post('/api/events/reminders', eventInfo);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);

export const inviteSingle = createAsyncThunk(
  'calendar/send_invite',
  async (eventInfo, { rejectWithValue }) => {
    try {
      const res = await doSomethingApi.post('/api/events/invite', eventInfo);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);

export const findGuest = createAsyncThunk(
  'calendar/find_guest',
  async (guestInfo, { rejectWithValue }) => {
    try {
      const res = await doSomethingApi.post('/api/profiles/find', guestInfo);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);

export const findAndInvite = createAsyncThunk(
  'calendar/find_and_invite',
  async (data, { rejectWithValue, dispatch }) => {
    const { creator, ...others } = data;
    try {
      const res = await doSomethingApi.post(
        '/api/users/find-and-invite',
        others,
      );
      const { success, updatedEvent } = res.data;
      if (success) {
        dispatch(getUser(creator));
        dispatch(getInvitedEvents(creator));
        dispatch(setSelectedEvent(updatedEvent));
      }
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);

export const removeInvitedGuest = createAsyncThunk(
  'calendar/remove_invited',
  async (data, { rejectWithValue, dispatch }) => {
    const { eventId, guest } = data;
    try {
      const res = await doSomethingApi.put(
        `/api/events/${eventId}/guests`,
        guest,
      );
      const { userProfile, ...others } = res.data;
      dispatch(updateActiveUser(userProfile));
      return { ...others };
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);

export const updateEvent = createAsyncThunk(
  'calendar/update_event',
  async (data, { rejectWithValue, dispatch }) => {
    const { eventId, ...others } = data;
    try {
      const res = await doSomethingApi.put(
        `/api/events/${eventId}/update`,
        others,
      );
      const { userProfile, ...eventData } = res.data;
      dispatch(updateActiveUser(userProfile));
      return eventData;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);

export const updateEventRsvpStatus = createAsyncThunk(
  'calendar/update_event_rsvp_status',
  async (data, { rejectWithValue, dispatch }) => {
    const { eventId, ...others } = data;
    try {
      const res = await doSomethingApi.put(
        `/api/events/${eventId}/update`,
        others,
      );
      const { userProfile, ...eventData } = res.data;
      dispatch(updateActiveUser(userProfile));
      return eventData;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);

export const processRsvp = createAsyncThunk(
  'calendar/rsvp',
  async (data, { rejectWithValue, dispatch }) => {
    const { eventId, ...others } = data;
    try {
      const res = await doSomethingApi.put(
        `/api/events/${eventId}/rsvp`,
        others,
      );
      const { userProfile, ...rsvpData } = res.data;
      dispatch(updateActiveUser(userProfile));
      return { ...rsvpData };
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);

export const cancelRsvp = createAsyncThunk(
  'calendar/cancel_rsvp',
  async (data, { rejectWithValue, dispatch }) => {
    const { eventId, ...others } = data;
    try {
      const res = await doSomethingApi.put(
        `/api/events/${eventId}/rsvp`,
        others,
      );
      const { userProfile, ...rsvpdata } = res.data;
      dispatch(updateActiveUser(userProfile));
      return rsvpdata;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);

export const deleteEvent = createAsyncThunk(
  'calendar/delete_event',
  async (data, { rejectWithValue, dispatch }) => {
    try {
      const res = await doSomethingApi.delete(`/api/events/${data}/delete`);
      const { userProfile, ...others } = res.data;
      dispatch(updateActiveUser(userProfile));
      return others;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);

export const calendarAdapeter = createEntityAdapter();
const initialState = calendarAdapeter.getInitialState({
  loading: false,
  open: false,
  currentMonth: getMonth(),
  monthIndex: dayjs().month(),
  currentMonthSmall: getMonth(),
  monthIndexSmall: dayjs().month(),
  daySelected: null,
  allEvents: null,
  currentEvents: null,
  selectedEvent: null,
  guestList: null,
  eventsAttending: null,
  isPublic: false,
  rsvpOpen: true,
  eventType: '',
  eventTypeInput: '',
  eventTime: DEFAULT_TIME,
  eventLoc: '',
  eventNote: '',
  selectedLabel: labelClasses[0],
  selectedFriend: null,
  invitedGuestInput: '',
  invitedGuests: [],
  headcount: '',
  calendarSuccess: null,
  calendarErrors: null,
});

export const calendarSlice = createSlice({
  name: 'calendar',
  initialState,
  reducers: {
    setDaySelected: (state, action) => {
      const { day } = action.payload;
      if (!day || !dayjs(day).isValid()) {
        state.calendarErrors = 'Invalid Date';
        return;
      }
      if (state.eventTime === '') {
        state.eventTime = DEFAULT_TIME;
      }

      state.daySelected = day;
      state.calendarErrors = null;
    },
    setEvents: (state, action) => {
      state.allEvents = action.payload.events;
      state.currentEvents = action.payload.currents;
    },
    setCurrentMonth: (state, action) => {
      state.currentMonth = getMonth(action.payload);
    },
    setMonthIndex: (state, action) => {
      state.monthIndex = action.payload;
    },
    setCurrentMonthSmall: (state, action) => {
      state.currentMonthSmall = getMonth(action.payload);
    },
    setMonthIndexSmall: (state, action) => {
      state.monthIndexSmall = action.payload;
    },
    setGuestList: (state, action) => {
      state.guestList = action.payload;
    },
    setEventsAttending: (state, action) => {
      state.eventsAttending = action.payload;
    },
    setSelectedEvent: (state, action) => {
      state.selectedEvent = action.payload;
      if (action.payload === null) {
        state.isPublic = false;
        state.rsvpOpen = true;
        state.eventType = '';
        state.eventTypeInput = '';
        state.eventTime = DEFAULT_TIME;
        state.eventLoc = '';
        state.eventNote = '';
        state.selectedLabel = labelClasses[0];
        state.invitedGuestInput = '';
        state.invitedGuests = [];
      } else {
        const optionMatch = typeOptions.find(
          (item) => item.value === action.payload.type,
        );
        const eventAttendees = action.payload.attendees;
        const rsvpUser = action.payload.rsvpUser ?? undefined;
        const myRsvp = rsvpUser
          ? eventAttendees?.find((item) => item._id === rsvpUser)
          : undefined;
        state.isPublic = action.payload.isPublic;
        state.rsvpOpen = action.payload.rsvpOpen;
        state.eventType = optionMatch ? action.payload.type : 'Other';
        state.eventTypeInput = !optionMatch ? action.payload.type : '';
        state.eventTime = action.payload.time;
        state.eventLoc = action.payload.location;
        state.eventNote = action.payload.notes;
        state.selectedLabel = action.payload.label;
        state.invitedGuests = action.payload.invitedGuests;
        state.headcount = myRsvp ? String(myRsvp.headcount) : '';
      }
    },
    setIsPublic: (state, action) => {
      state.isPublic = action.payload;
    },
    setRSVPOpen: (state, action) => {
      state.rsvpOpen = action.payload;
    },
    setEventType: (state, action) => {
      state.eventType = action.payload;
      if (action.payload !== 'other') state.eventTypeInput = '';
    },
    setEventTypeInput: (state, action) => {
      state.eventTypeInput = action.payload;
    },
    setEventTime: (state, action) => {
      state.eventTime = action.payload;
    },
    setEventLoc: (state, action) => {
      state.eventLoc = action.payload;
    },
    setEventNote: (state, action) => {
      state.eventNote = action.payload;
    },
    setHeadcount: (state, action) => {
      state.headcount = action.payload;
    },
    setSelectedLabel: (state, action) => {
      state.selectedLabel = action.payload;
    },
    setSelectedFriend: (state, action) => {
      state.selectedFriend = action.payload === '' ? null : action.payload;
    },
    setInvitedGuestInput: (state, action) => {
      state.invitedGuestInput = action.payload;
    },
    addRemoveFriendGuestList: (state, action) => {
      const onList = state.invitedGuests.includes(action.payload._id);
      state.invitedGuests = onList
        ? state.invitedGuests.filter((guest) => guest !== action.payload._id)
        : [...state.invitedGuests, action.payload._id];
      state.selectedFriend = null;
    },
    clearSelectedDay: (state) => {
      state.daySelected = null;
    },
    setCalendarErrors: (state, action) => {
      state.calendarErrors = action.payload;
    },
    clearEvent: (state) => {
      state.isPublic = false;
      state.rsvpOpen = true;
      state.eventType = '';
      state.eventTypeInput = '';
      state.eventTime = DEFAULT_TIME;
      state.eventLoc = '';
      state.eventNote = '';
      state.selectedLabel = labelClasses[0];
      state.invitedGuestInput = '';
      state.invitedGuests = [];
    },
    cancelDay: (state) => {
      state.daySelected = null;
      state.selectedEvent = null;
      state.isPublic = false;
      state.rsvpOpen = true;
      state.eventType = '';
      state.eventTypeInput = '';
      state.eventTime = DEFAULT_TIME;
      state.eventLoc = '';
      state.eventNote = '';
      state.selectedLabel = labelClasses[0];
      state.invitedGuestInput = '';
      state.invitedGuests = [];
    },
    clearCalendarSuccess: (state) => {
      state.calendarSuccess = null;
    },
    clearCalendarErrors: (state) => {
      state.calendarErrors = null;
    },
  },
  extraReducers: (builders) => {
    builders
      .addCase(createEvent.pending, (state) => {
        state.loading = true;
        state.calendarErrors = null;
      })
      .addCase(createEvent.fulfilled, (state, action) => {
        state.loading = false;
        state.allEvents = action.payload.events;
        state.currentEvents = action.payload.currents;
        state.calendarSuccess = action.payload.success;
        state.open = false;
        state.isPublic = false;
        state.rsvpOpen = true;
        state.eventType = '';
        state.eventTypeInput = '';
        state.eventTime = DEFAULT_TIME;
        state.eventLoc = '';
        state.eventNote = '';
        state.selectedLabel = labelClasses[0];
        state.invitedGuestInput = '';
        state.invitedGuests = [];
      })
      .addCase(createEvent.rejected, (state, action) => {
        state.loading = false;
        state.calendarErrors = action.payload;
      })
      .addCase(getAllEvents.pending, (state) => {
        state.loading = true;
        state.calendarErrors = null;
      })
      .addCase(getAllEvents.fulfilled, (state, action) => {
        state.loading = false;
        state.allEvents = action.payload.events;
        state.currentEvents = action.payload.current;
      })
      .addCase(getAllEvents.rejected, (state, action) => {
        state.loading = false;
        state.calendarErrors = action.payload;
      })
      .addCase(getInvitedEvents.pending, (state) => {
        state.loading = true;
        state.calendarErrors = null;
      })
      .addCase(getInvitedEvents.fulfilled, (state, action) => {
        state.loading = false;
        state.allEvents = action.payload.events;
        state.currentEvents = action.payload.current;
      })
      .addCase(getInvitedEvents.rejected, (state, action) => {
        state.loading = false;
        state.calendarErrors = action.payload;
      })
      .addCase(getSingleEvent.pending, (state) => {
        state.loading = true;
        state.calendarErrors = null;
      })
      .addCase(getSingleEvent.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedEvent = action.payload;
      })
      .addCase(getSingleEvent.rejected, (state, action) => {
        state.loading = false;
        state.calendarErrors = action.payload;
      })
      .addCase(sendReminders.pending, (state) => {
        state.loading = true;
        state.calendarErrors = null;
      })
      .addCase(sendReminders.fulfilled, (state, action) => {
        state.loading = false;
        state.calendarSuccess = action.payload;
      })
      .addCase(sendReminders.rejected, (state, action) => {
        state.loading = false;
        state.calendarErrors = action.payload;
      })
      .addCase(inviteSingle.pending, (state) => {
        state.loading = true;
        state.calendarErrors = null;
      })
      .addCase(inviteSingle.fulfilled, (state, action) => {
        state.loading = false;
        state.calendarSuccess = action.payload;
      })
      .addCase(inviteSingle.rejected, (state, action) => {
        state.loading = false;
        state.calendarErrors = action.payload;
      })
      .addCase(findGuest.pending, (state) => {
        state.loading = true;
        state.calendarErrors = null;
      })
      .addCase(findGuest.fulfilled, (state, action) => {
        const isInvited = state.invitedGuests.some(
          (item) => item._id === action.payload._id,
        );
        state.loading = false;
        if (isInvited) {
          state.calendarErrors = { guest: 'Guest already invited' };
        } else {
          state.invitedGuestInput = '';
          state.invitedGuests = [...state.invitedGuests, action.payload];
        }
      })
      .addCase(findGuest.rejected, (state, action) => {
        state.loading = false;
        state.calendarErrors = action.payload;
      })
      .addCase(findAndInvite.pending, (state) => {
        state.loading = true;
        state.calendarErrors = null;
      })
      .addCase(findAndInvite.fulfilled, (state, action) => {
        state.loading = false;
        state.calendarSuccess = action.payload.success;
      })
      .addCase(findAndInvite.rejected, (state, action) => {
        state.loading = false;
        state.calendarErrors = action.payload;
      })
      .addCase(removeInvitedGuest.pending, (state) => {
        state.loading = true;
        state.calendarErrors = null;
      })
      .addCase(removeInvitedGuest.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedEvent = action.payload.updated;
        state.allEvents = action.payload.events;
        state.currentEvents = action.payload.currents;
        state.calendarSuccess = action.payload.success;
        state.calendarErrors = null;
      })
      .addCase(removeInvitedGuest.rejected, (state, action) => {
        state.loading = false;
        state.calendarErrors = action.payload;
      })
      .addCase(updateEvent.pending, (state) => {
        state.loading = true;
        state.calendarErrors = null;
      })
      .addCase(updateEvent.fulfilled, (state, action) => {
        const { updated, events, currents, success } = action.payload;
        const optionMatch = typeOptions.find(
          (item) => item.value === updated.type,
        );
        state.loading = false;
        state.allEvents = events;
        state.currentEvents = currents;
        state.selectedEvent = updated;
        state.isPublic = updated?.isPublic;
        state.rsvpOpen = updated?.rsvpOpen;
        state.eventType = optionMatch ? updated?.type : 'Other';
        state.eventTypeInput = !optionMatch ? updated?.type : '';
        state.eventTime = updated?.time;
        state.eventLoc = updated?.location;
        state.eventNote = updated?.notes;
        state.selectedLabel = updated?.label;
        state.invitedGuests = updated?.invitedGuests;
        state.calendarSuccess = success;
        state.calendarErrors = null;
      })
      .addCase(updateEvent.rejected, (state, action) => {
        state.loading = false;
        state.calendarErrors = action.payload;
      })
      .addCase(updateEventRsvpStatus.pending, (state) => {
        state.loading = true;
        state.calendarErrors = false;
      })
      .addCase(updateEventRsvpStatus.fulfilled, (state, action) => {
        state.loading = false;
        state.allEvents = action.payload.events;
        state.currentEvents = action.payload.currents;
        state.calendarSuccess = action.payload.success;
        state.calendarErrors = null;
      })
      .addCase(updateEventRsvpStatus.rejected, (state, action) => {
        state.loading = false;
        state.calendarErrors = action.payload;
      })
      .addCase(processRsvp.pending, (state) => {
        state.loading = true;
        state.calendarErrors = null;
      })
      .addCase(processRsvp.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedEvent = action.payload.updated;
        state.allEvents = action.payload.events;
        state.currentEvents = action.payload.currents;
        state.guestList = action.payload.updated.attendees;
        state.calendarSuccess = action.payload.success;
        state.headcount = '';
        state.calendarErrors = null;
      })
      .addCase(processRsvp.rejected, (state, action) => {
        state.loading = false;
        state.calendarErrors = action.payload;
      })
      .addCase(cancelRsvp.pending, (state) => {
        state.loading = true;
        state.calendarErrors = null;
      })
      .addCase(cancelRsvp.fulfilled, (state, action) => {
        state.loading = false;
        state.allEvents = action.payload.events;
        state.currentEvents = action.payload.currents;
        state.guestList = action.payload.updated.attendees;
        state.calendarSuccess = action.payload.success;
        state.headcount = '';
        state.calendarErrors = null;
      })
      .addCase(cancelRsvp.rejected, (state, action) => {
        state.loading = false;
        state.calendarErrors = action.payload;
      })
      .addCase(deleteEvent.pending, (state) => {
        state.loading = true;
        state.calendarErrors = null;
      })
      .addCase(deleteEvent.fulfilled, (state, action) => {
        state.loading = false;
        state.allEvents = action.payload.events;
        state.currentEvents = action.payload.currents;
        state.calendarSuccess = action.payload.success;
        state.selectedEvent = null;
      })
      .addCase(deleteEvent.rejected, (state, action) => {
        state.loading = false;
        state.calendarErrors = action.payload;
      })
      .addCase('user/logout', () => initialState);
  },
});

export const {
  setDaySelected,
  setEvents,
  setCurrentMonth,
  setMonthIndex,
  setCurrentMonthSmall,
  setMonthIndexSmall,
  setGuestList,
  setEventsAttending,
  setFSDayEvents,
  setSelectedEvent,
  setIsPublic,
  setRSVPOpen,
  setEventType,
  setEventTypeInput,
  setEventTime,
  setEventLoc,
  setEventNote,
  setHeadcount,
  setSelectedLabel,
  setSelectedFriend,
  setInvitedGuestInput,
  addRemoveFriendGuestList,
  clearSelectedDay,
  clearFSDayEvents,
  setCalendarErrors,
  clearEvent,
  cancelDay,
  clearCalendarSuccess,
  clearCalendarErrors,
} = calendarSlice.actions;

export default calendarSlice.reducer;
