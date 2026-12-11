import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Menu, MenuItem, Stack, Typography } from '@mui/material';
import { setDeleteData, openDelete } from '../../redux/slices/appSlice';
import {
  setDaySelected,
  setSelectedEvent,
  processRsvp,
  cancelRsvp,
  updateEvent,
  deleteEvent,
} from '../../redux/slices/calendarSlice';
import {
  getBackgroundColor,
  to12Hour,
  buildRsvpData,
} from '../../util/helpers';
import dayjs from 'dayjs';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import EditIcon from '@mui/icons-material/Edit';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import UndoIcon from '@mui/icons-material/Undo';
import RsvpIcon from '@mui/icons-material/Rsvp';
import AddAPhotoIcon from '@mui/icons-material/AddAPhoto';
import InfoIcon from '@mui/icons-material/Info';
import './eventTemplate.scss';
import Paper from '../Paper';
import Switch from '../Switch';
import IconBtn from '../IconBtn';

const EventTemplate = ({ data, type }) => {
  const { activeUser, allUsers } = useSelector((state) => state.user);
  const { calendarSuccess } = useSelector((state) => state.calendar);
  const [anchorEl, setAnchorEl] = useState(null);
  const [checked, setChecked] = useState(Boolean(data?.rsvpOpen));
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
  const rsvp = data?.attendees?.find((item) => item?._id === activeUser?._id);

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
        action: deleteEvent({ event: data._id, user: activeUser?._id }),
      }),
    );
    dispatch(openDelete(true));
  };

  const handleRsvpClick = () => {
    closeMenu();
    const rsvpData = {
      ...data,
      rsvpUser: activeUser?._id,
    };
    dispatch(setSelectedEvent(rsvpData));
  };

  const handleCancelClick = () => {
    const sharedArgs = {
      selectedEvent: data,
      headcount: rsvp.headcount,
      cancel: true,
    };
    closeMenu();
    dispatch(cancelRsvp(buildRsvpData(sharedArgs)));
  };

  const updateRsvpStatus = () => {
    setChecked(!checked);
    dispatch(
      updateEvent({ _id: data._id, user: activeUser?._id, rsvpOpen: !checked }),
    );
  };

  useEffect(() => {
    setChecked(Boolean(data?.rsvpOpen));
  }, [data?.rsvpOpen]);

  useEffect(() => {
    if (calendarSuccess) dispatch(openDelete(false));
  }, [calendarSuccess, dispatch]);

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
                    checked={checked}
                    color='secondary'
                    onChange={updateRsvpStatus}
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
            <Stack direction='row' sx={{ gap: 1 }}>
              <RsvpIcon />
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
