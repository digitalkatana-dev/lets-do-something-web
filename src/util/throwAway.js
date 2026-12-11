const invitedSet = new Set(selectedEvent?.invitedGuests);
const invitedIdentifiers = [
  activeUser?._id,
  activeUser?.email,
  activeUser?.phone,
];
const isHost =
  Boolean(activeUser?._id) && selectedEvent?.createdBy?._id === activeUser._id;
const isInvited =
  !isHost &&
  (Boolean(selectedEvent?.isPublic) ||
    invitedIdentifiers.some((id) => id && invitedSet.has(id)));

const currentUser = activeUser?._id;
const eventAuthor = selectedEvent?.createdBy?._id;
const isOwner = eventAuthor === currentUser;
const isAttending = eventsAttending?.some((e) => e._id === selectedEvent?._id);
const rsvp = selectedEvent?.attendees?.find((a) => a?._id === currentUser);
const currentDate = dayjs();

const isFutureOrToday = dayjs(daySelected).isSameOrAfter(currentDate, 'day');
