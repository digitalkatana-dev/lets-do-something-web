import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Box, Tabs, Tab } from '@mui/material';
import {
  createEvent,
  updateEvent,
  processRsvp,
} from '../../../../../../redux/slices/calendarSlice';
import {
  createMemory,
  clearMemorySuccess,
} from '../../../../../../redux/slices/memorySlice';
import {
  buildCreateData,
  buildUpdateData,
  buildRsvpData,
  objectMatch,
} from '../../../../../../util/helpers';
import dayjs from 'dayjs';
import Panel from './components/Panel';
import FormTab from './components/FormTab';
import InviteTab from './components/InviteTab';
import Button from '../../../../../../components/Button';
import './tabs.scss';

const EventTabs = () => {
  const { activeUser } = useSelector((state) => state.user);
  const { memorySuccess } = useSelector((state) => state.memory);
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
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [cropped, setCropped] = useState(null);
  const dispatch = useDispatch();
  const isAfterCheck = selectedEvent
    ? dayjs(selectedEvent?.date).isSameOrAfter(dayjs(daySelected))
    : false;
  const isBeforeCheck = selectedEvent
    ? dayjs(selectedEvent?.date).isBefore(dayjs(daySelected))
    : false;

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

  const handleAddMemory = () => {
    const fileName = `${file.name.split('.')[0]}--${
      new Date().toISOString().split('T')[0]
    }`;

    cropped.toBlob((blob) => {
      let memory = new FormData();
      memory.append('memory', blob, fileName);
      memory.append('date', selectedEvent?.date);
      memory.append('location', selectedEvent?.location);
      memory.append('eventId', selectedEvent._id);
      dispatch(createMemory(memory));
    });
  };

  useEffect(() => {
    if (
      calendarSuccess === 'Event created successfully!' ||
      calendarSuccess === 'Event updated successfully!'
    ) {
      setValue(0);
    }
  }, [calendarSuccess]);

  useEffect(() => {
    if (memorySuccess) {
      setFile(null);
      setPreview(null);
      setCropped(null);
      setTimeout(() => {
        dispatch(clearMemorySuccess());
      }, 1500);
    }
  }, [memorySuccess, dispatch]);

  return (
    <section id='event-tabs'>
      <Box className='label-container'>
        <Tabs value={value} onChange={handleChange} centered>
          <Tab label='Create/Modify' {...a11yProps(0)} className='label' />
          <Tab label='Invite' {...a11yProps(1)} className='label' />
        </Tabs>
      </Box>
      <Box className='tab-container'>
        <Panel value={value} index={0} className='panel'>
          <FormTab
            file={file}
            setFile={setFile}
            preview={preview}
            setPreview={setPreview}
            cropped={cropped}
            setCropped={setCropped}
          />
        </Panel>
        <Panel value={value} index={1} className='panel'>
          <InviteTab />
        </Panel>
      </Box>
      <div className='event-action-container'>
        {selectedEvent && isAfterCheck ? (
          <Button
            disabled={!file}
            btnClass='event-submit-btn'
            onClick={handleAddMemory}
          >
            Upload Memory
          </Button>
        ) : (
          <>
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
          </>
        )}
      </div>
    </section>
  );
};

export default EventTabs;
