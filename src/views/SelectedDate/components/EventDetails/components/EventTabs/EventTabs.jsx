import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Box, Tabs, Tab } from '@mui/material';
import {
  createEvent,
  updateEvent,
  processRsvp,
  clearCalendarSuccess,
} from '../../../../../../redux/slices/calendarSlice';
import {
  buildCreateData,
  buildUpdateData,
  buildRsvpData,
  objectMatch,
} from '../../../../../../util/helpers';
import Panel from './components/Panel';
import FormTab from './components/FormTab';
import InviteTab from './components/InviteTab';
import Button from '../../../../../../components/Button';
import './tabs.scss';

const EventTabs = () => {
  const { activeUser } = useSelector((state) => state.user);
  const calendarState = useSelector((state) => state.calendar);
  const {
    open,
    daySelected,
    eventsAttending,
    selectedEvent,
    isPublic,
    rsvpOpen,
    eventType,
    eventTypeInput,
    eventTime,
    eventLoc,
    eventNote,
    invitedGuests,
    selectedLabel,
    calendarSuccess,
    calendarErrors,
  } = calendarState;
  const [value, setValue] = useState(0);
  const [warning, setWarning] = useState(false);
  const dispatch = useDispatch();

  const isHost = selectedEvent?.createdBy?._id === activeUser?._id;
  const isAttending = eventsAttending?.some(
    (e) => e._id === selectedEvent?._id,
  );

  const a11yProps = (i) => {
    return {
      id: `tab-${i}`,
      'aria-controls': `tabpanel-${i}`,
    };
  };

  const isSubmitDisabled = () => {
    if (!selectedEvent) return !eventType || !eventTime || !eventLoc;
    if (isHost) {
      const current = {
        isPublic,
        rsvpOpen,
        type: eventType === 'other' ? eventTypeInput : eventType,
        time: eventTime,
        location: eventLoc,
        notes: eventNote,
        label: selectedLabel,
      };
      const original = {
        isPublic: selectedEvent.isPublic,
        rsvpOpen: selectedEvent.rsvpOpen,
        type: selectedEvent.type,
        time: selectedEvent.time,
        location: selectedEvent.location,
        notes: selectedEvent.notes,
        label: selectedEvent.label,
      };
      return objectMatch(current, original);
    }
  };

  const handleChange = (e, newValue) => {
    setValue(newValue);
  };

  const handleSubmit = () => {
    const sharedArgs = { ...calendarState, isAttending, selectedEvent };

    if (!selectedEvent) {
      if (invitedGuests.length === 0 && !warning) return setWarning(true);
      dispatch(createEvent(buildCreateData(sharedArgs)));
      setWarning(false);
    } else if (isHost) {
      dispatch(updateEvent(buildUpdateData(sharedArgs)));
    } else {
      dispatch(processRsvp(buildRsvpData(sharedArgs)));
    }
  };

  const handleCalendarSuccess = useCallback(() => {
    if (
      calendarSuccess === 'Event created successfully!' ||
      calendarSuccess === 'Event updated successfully!'
    ) {
      setValue(0);
      dispatch(clearCalendarSuccess());
    }
  }, [calendarSuccess, dispatch]);

  useEffect(() => {
    handleCalendarSuccess();
  }, [handleCalendarSuccess]);

  return (
    <section id='event-tabs'>
      <Box className='label-container'>
        <Tabs value={value} onChange={handleChange} centered>
          <Tab className='label' label='Create/Modify' {...a11yProps(0)} />
          <Tab className='label' label='Invite' {...a11yProps(1)} />
        </Tabs>
      </Box>
      <Box className='tab-container'>
        <Panel value={value} index={0} className='panel'>
          <FormTab />
        </Panel>
        <Panel value={value} index={1} className='panel'>
          <InviteTab />
        </Panel>
      </Box>
      <div className='event-action-container'>
        {warning ? (
          <Alert
            severity='warning'
            action={
              <div className='warning-action-container'>
                <Button onClick={() => setWarning(false)}>Cancel</Button>
                <Button onClick={handleSubmit}>Proceed</Button>
              </div>
            }
          >
            Don't forget to invite friends!
          </Alert>
        ) : (
          <Button
            disabled={isSubmitDisabled()}
            width='150px'
            btnClass='event-submit-btn'
            onClick={handleSubmit}
          >
            Submit
          </Button>
        )}
      </div>
    </section>
  );
};

export default EventTabs;
