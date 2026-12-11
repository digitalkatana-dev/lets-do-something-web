import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  setSelectedEvent,
  setEventTime,
} from '../../../../redux/slices/calendarSlice';
import { DEFAULT_TIME } from '../../../../util/helpers';
import CancelIcon from '@mui/icons-material/Cancel';
import './details.scss';
import UnauthenticatedView from './components/UnauthenticatedView';
import EventTabs from './components/EventTabs';
import GuestRsvpView from './components/GuestRsvpView';
import Paper from '../../../../components/Paper';
import IconBtn from '../../../../components/IconBtn';

const EventDetails = () => {
  const { activeUser } = useSelector((state) => state.user);
  const { selectedEvent } = useSelector((state) => state.calendar);
  const dispatch = useDispatch();

  const isHost = selectedEvent?.createdBy?._id === activeUser?._id;

  const handleClose = () => {
    dispatch(setSelectedEvent(null));
    dispatch(setEventTime(DEFAULT_TIME));
  };

  return (
    <Paper id='event-details'>
      {selectedEvent && (
        <IconBtn className='cancel-clear' onClick={handleClose}>
          <CancelIcon className='clear-icon' />
        </IconBtn>
      )}
      {!activeUser && <UnauthenticatedView />}
      {activeUser && (
        <>
          {!selectedEvent || (selectedEvent && isHost) ? (
            <EventTabs />
          ) : (
            <GuestRsvpView />
          )}
        </>
      )}
    </Paper>
  );
};

export default EventDetails;
