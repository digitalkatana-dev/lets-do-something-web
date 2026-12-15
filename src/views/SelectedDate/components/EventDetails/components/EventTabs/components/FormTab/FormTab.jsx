import { useCallback, useEffect, useMemo, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Stack, Typography } from '@mui/material';
import { MuiFileInput } from 'mui-file-input';
import {
  setIsPublic,
  setRSVPOpen,
  setEventType,
  setEventTypeInput,
  setEventTime,
  setEventLoc,
  setEventNote,
  setInvitedGuestInput,
  setSelectedLabel,
} from '../../../../../../../../redux/slices/calendarSlice';
import { forgetMemory } from '../../../../../../../../redux/slices/memorySlice';
import {
  tagStyle,
  filterEventMemories,
} from '../../../../../../../../util/helpers';
import { labelClasses, typeOptions } from '../../../../../../../../util/data';
import CelebrationIcon from '@mui/icons-material/Celebration';
import DetailsIcon from '@mui/icons-material/Details';
import EventIcon from '@mui/icons-material/Event';
import MyLocationIcon from '@mui/icons-material/MyLocation';
import EditNoteIcon from '@mui/icons-material/EditNote';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import CheckIcon from '@mui/icons-material/Check';
import CancelIcon from '@mui/icons-material/Cancel';
import Cropper from 'react-cropper';
import dayjs from 'dayjs';
import Switch from '../../../../../../../../components/Switch';
import TextInput from '../../../../../../../../components/TextInput';
import IconBtn from '../../../../../../../../components/IconBtn';
import Button from '../../../../../../../../components/Button';

const FormTab = ({
  file,
  preview,
  cropped,
  setFile,
  setPreview,
  setCropped,
}) => {
  const { activeUser } = useSelector((state) => state.user);
  const { allMemories, memorySuccess } = useSelector((state) => state.memory);
  const calendarState = useSelector((state) => state.calendar);
  const {
    daySelected,
    selectedEvent,
    isPublic,
    rsvpOpen,
    eventType,
    eventTypeInput,
    eventTime,
    eventLoc,
    eventNote,
    selectedLabel,
    calendarErrors,
  } = calendarState;
  const isAfterCheck = selectedEvent
    ? dayjs(selectedEvent?.date).isSameOrAfter(dayjs(daySelected))
    : false;
  const isBeforeCheck = selectedEvent
    ? dayjs(selectedEvent?.date).isBefore(dayjs(daySelected))
    : false;
  const cropperRef = useRef(null);
  const dispatch = useDispatch();
  const isHost = selectedEvent?.createdBy?._id === activeUser?._id;
  const eventMemories = useMemo(
    () => filterEventMemories({ allMemories, selectedEvent }),
    [allMemories, selectedEvent],
  );
  const isInvited =
    (!isHost && selectedEvent?.invitedGuests?.includes(activeUser?._id)) ||
    (!isHost && selectedEvent?.invitedGuests?.includes(activeUser?.email)) ||
    (!isHost && selectedEvent?.invitedGuests?.includes(activeUser?.phone)) ||
    (!isHost && selectedEvent?.isPublic);

  const onCrop = () => {
    const cropper = cropperRef.current?.cropper;
    setCropped(cropper.getCroppedCanvas());
  };

  const handleChange = (input, value) => {
    const actionMap = {
      public: setIsPublic,
      available: setRSVPOpen,
      type: setEventType,
      other: setEventTypeInput,
      time: setEventTime,
      loc: setEventLoc,
      notes: setEventNote,
      label: setSelectedLabel,
      guest: setInvitedGuestInput,
    };

    const action = actionMap[input];

    action && dispatch(action(value));
  };

  const handleFileChange = (selectedFile) => {
    setFile(selectedFile);

    if (selectedFile) {
      const reader = new FileReader();
      reader.onload = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(selectedFile);
    } else {
      setPreview(null);
      setCropped(null);
    }
  };

  const handleClearFile = () => {
    setFile(null);
    setPreview(null);
    setCropped(null);
  };

  const handleForgetMemory = (id) => {
    dispatch(forgetMemory(id));
  };

  return (
    <form className='detail-form'>
      <section className='detail-section alt'>
        <Stack direction='row' spacing={1} sx={{ alignItems: 'center' }}>
          <Typography>Private</Typography>
          <Switch
            checked={isPublic}
            onChange={() => handleChange('public', !isPublic)}
            color='secondary'
          />
          <Typography>Public</Typography>
        </Stack>
      </section>
      <section className='detail-section alt'>
        <Stack direction='row' spacing={1} sx={{ alignItems: 'center' }}>
          <Typography>RSVP Closed</Typography>
          <Switch
            checked={rsvpOpen}
            onChange={() => handleChange('available', !rsvpOpen)}
            color='secondary'
          />
          <Typography>RSVP Open</Typography>
        </Stack>
      </section>
      <section className='detail-section alt'>
        <TextInput
          select
          variant='standard'
          label='Event Type'
          leftIcon={<CelebrationIcon className='icon' />}
          selectOptions={typeOptions}
          value={eventType}
          onChange={(e) => handleChange('type', e.target.value)}
          fullWidth
        />
        {eventType === 'Other' && (
          <TextInput
            style={{ marginTop: '15px' }}
            variant='standard'
            label='Other'
            leftIcon={<DetailsIcon className='icon' />}
            value={eventTypeInput}
            onChange={(e) => handleChange('other', e.target.value)}
            fullWidth
          />
        )}
      </section>
      <section className='detail-section'>
        <EventIcon className='icon space' />
        <h4>
          {selectedEvent ? (
            <>{dayjs(selectedEvent?.date).format('dddd, MMMM DD')}</>
          ) : (
            <>{dayjs(daySelected)?.format('dddd, MMMM DD')}</>
          )}
        </h4>
      </section>
      <section className='detail-section'>
        <TextInput
          type='time'
          variant='standard'
          label='Time'
          value={eventTime}
          onChange={(e) => handleChange('time', e.target.value)}
          error={calendarErrors?.time}
          helperText={calendarErrors?.time}
          fullWidth
        />
      </section>
      <section className='detail-section'>
        <TextInput
          variant='standard'
          label='Location'
          leftIcon={<MyLocationIcon className='icon' />}
          value={eventLoc}
          onChange={(e) => handleChange('loc', e.target.value)}
          error={calendarErrors?.location}
          helperText={calendarErrors?.location}
          fullWidth
        />
      </section>
      <section className='detail-section'>
        <TextInput
          variant='standard'
          multiline
          maxRows={5}
          label='Notes'
          leftIcon={<EditNoteIcon className='icon' />}
          value={eventNote}
          onChange={(e) => handleChange('notes', e.target.value)}
          fullWidth
        />
      </section>
      <section className='detail-section'>
        <BookmarkBorderIcon className='icon space' />
        <div className='tag-swatch'>
          {labelClasses.map((item, i) => (
            <span
              key={i}
              onClick={() => handleChange('label', item)}
              style={tagStyle(item)}
            >
              {selectedLabel === item && <CheckIcon fontSize='4' />}
            </span>
          ))}
        </div>
      </section>
      {isAfterCheck && (
        <section className='detail-section alt'>
          <MuiFileInput
            placeholder='Click to Upload Memory'
            size='small'
            margin='dense'
            variant='standard'
            fullWidth
            value={file}
            onChange={handleFileChange}
          />
          <div className='img-preview-container'>
            {preview && (
              <>
                <IconBtn className='clear-file' onClick={handleClearFile}>
                  <CancelIcon className='clear-icon' />
                </IconBtn>
                <Cropper
                  src={preview}
                  initialAspectRatio={16 / 9}
                  guides={false}
                  background={false}
                  crop={onCrop}
                  ref={cropperRef}
                />
              </>
            )}
          </div>
        </section>
      )}
      {isAfterCheck && !preview && eventMemories?.length > 0 && (
        <section className='memory-management-container'>
          {allMemories.map((mem) => (
            <div key={mem._id} className='mem-wrapper'>
              <IconBtn
                className='mem-del-btn'
                onClick={() => handleForgetMemory(mem._id)}
              >
                <CancelIcon />
              </IconBtn>
              <img src={mem.image} alt='' />
            </div>
          ))}
        </section>
      )}
    </form>
  );
};

export default FormTab;
