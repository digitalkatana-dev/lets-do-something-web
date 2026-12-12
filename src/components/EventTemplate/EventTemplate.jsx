import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Menu, MenuItem, Stack, Typography } from '@mui/material';
import { setDeleteData, openDelete } from '../../redux/slices/appSlice';
import {
  setDaySelected,
  setSelectedEvent,
  cancelRsvp,
  updateEvent,
  setRSVPOpen,
  updateEventRsvpStatus,
  deleteEvent,
} from '../../redux/slices/calendarSlice';
import {
  getBackgroundColor,
  to12Hour,
  buildRsvpData,
  buildRsvpStatusData,
} from '../../util/helpers';
import dayjs from 'dayjs';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import EditIcon from '@mui/icons-material/Edit';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import UndoIcon from '@mui/icons-material/Undo';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import AddAPhotoIcon from '@mui/icons-material/AddAPhoto';
import InfoIcon from '@mui/icons-material/Info';
import './eventTemplate.scss';
import Paper from '../Paper';
import Switch from '../Switch';
import IconBtn from '../IconBtn';

const EventTemplate = ({ data, type }) => {
  const { activeUser, allUsers } = useSelector((state) => state.user);
  const [anchorEl, setAnchorEl] = useState(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const background = useMemo(
    () => getBackgroundColor(data?.label),
    [data?.label],
  );
  const isAttend = type === 'profile-attend';
  const isHost = data?.createdBy?._id === activeUser?._id;
  const isInvited =
    (!isHost && data?.invitedGuests?.includes(activeUser?._id)) ||
    (!isHost && data?.invitedGuests?.includes(activeUser?.email)) ||
    (!isHost && data?.invitedGuests?.includes(activeUser?.phone)) ||
    (!isHost && data?.isPublic);
  // Today's events count as upcoming, not past.
  const isPast = dayjs().isAfter(dayjs(data?.date), 'day');
  const myRsvp = data?.attendees?.find((item) => item?._id === activeUser?._id);

  const openMenu = (e) => setAnchorEl(e.currentTarget);
  const closeMenu = () => setAnchorEl(null);

  const handleInfoClick = () => {
    dispatch(setSelectedEvent(data));
    closeMenu();
  };

  const handleEditClick = () => {
    const day = dayjs(data.date).toString();
    closeMenu();
    dispatch(setSelectedEvent(data));
    if (type === 'profile-host') {
      dispatch(setDaySelected({ day }));
      navigate('/selected-day');
    }
  };

  const handleDeleteClick = () => {
    closeMenu();
    dispatch(
      setDeleteData({
        type: 'event',
        action: deleteEvent(data._id),
      }),
    );
    dispatch(openDelete(true));
  };

  const handleRsvpClick = () => {
    const day = dayjs(data.date).toString();
    closeMenu();
    const rsvpData = {
      ...data,
      rsvpUser: activeUser?._id,
    };
    dispatch(setSelectedEvent(rsvpData));
    if (type === 'profile-attend') {
      dispatch(setDaySelected({ day }));
      navigate('/selected-day');
    }
  };

  const handleCancelClick = () => {
    const sharedArgs = {
      selectedEvent: data,
      headcount: myRsvp.headcount,
      cancel: true,
    };
    closeMenu();
    dispatch(cancelRsvp(buildRsvpData(sharedArgs)));
  };

  const updateRsvpStatus = () => {
    const sharedArgs = { rsvpOpen: !data.rsvpOpen, selectedEvent: data };
    dispatch(updateEventRsvpStatus(buildRsvpStatusData(sharedArgs)));
  };

  return (
    <>
      <Paper
        className='event-template'
        elevation={7}
        style={{
          backgroundColor: background,
          fontWeight: 'bold',
        }}
      >
        <div className='event-info-container'>
          <p>
            {data.type} @ {data.location}
          </p>
          <p>
            {data.date} @ {to12Hour(data.time)}
          </p>
        </div>
        {isHost && (
          <>
            {type === 'profile-host' && (
              <div className='rsvp-container'>
                <h5>RSVP</h5>
                <Stack
                  direction='row'
                  spacing={1}
                  sx={{ justifyContent: 'center', alignItems: 'center' }}
                >
                  <Typography>Closed</Typography>
                  <Switch
                    checked={data.rsvpOpen}
                    onChange={updateRsvpStatus}
                    color='secondary'
                  />
                  <Typography>Open</Typography>
                </Stack>
              </div>
            )}
          </>
        )}
        <div className='event-menu-btn-container'>
          <IconBtn edge='end' className='event-menu-btn' onClick={openMenu}>
            <MoreVertIcon />
          </IconBtn>
        </div>
      </Paper>
      <Menu
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={closeMenu}
        anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        {!activeUser && (
          <MenuItem sx={{ color: 'steelblue' }} onClick={handleInfoClick}>
            <Stack direction='row' sx={{ gap: 1 }}>
              <InfoIcon />
              Info
            </Stack>
          </MenuItem>
        )}
        {isHost && (
          <>
            <MenuItem sx={{ color: 'steelblue' }} onClick={handleEditClick}>
              <Stack direction='row' sx={{ gap: 1 }}>
                {isPast ? (
                  <>
                    <AddAPhotoIcon />
                    Upload
                  </>
                ) : (
                  <>
                    <EditIcon />
                    Edit
                  </>
                )}
              </Stack>
            </MenuItem>
            <MenuItem sx={{ color: 'error.main' }} onClick={handleDeleteClick}>
              <Stack direction='row' sx={{ gap: 1 }}>
                <DeleteForeverIcon />
                Delete
              </Stack>
            </MenuItem>
          </>
        )}
        {activeUser && isInvited && !isPast && (
          <MenuItem sx={{ color: 'forestgreen' }} onClick={handleRsvpClick}>
            <Stack direction='row' sx={{ gap: 1, alignItems: 'center' }}>
              <EventAvailableIcon />
              RSVP
            </Stack>
          </MenuItem>
        )}
        {isAttend && (
          <>
            {!isPast && (
              <MenuItem
                onClick={handleCancelClick}
                sx={{ color: 'error.main' }}
              >
                <Stack direction='row' sx={{ gap: 1 }}>
                  <UndoIcon />
                  Cancel
                </Stack>
              </MenuItem>
            )}
            {isPast && (
              <MenuItem onClick={handleEditClick} sx={{ color: 'steelblue' }}>
                <Stack direction='row' sx={{ gap: 1 }}>
                  <AddAPhotoIcon />
                  Upload
                </Stack>
              </MenuItem>
            )}
          </>
        )}
      </Menu>
    </>
  );
};

export default EventTemplate;
