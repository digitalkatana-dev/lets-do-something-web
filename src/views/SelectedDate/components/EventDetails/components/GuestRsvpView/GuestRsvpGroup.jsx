import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Stack } from '@mui/material';
import { MuiFileInput } from 'mui-file-input';
import {
  setHeadcount,
  processRsvp,
  setSelectedEvent,
  clearCalendarSuccess,
  clearCalendarErrors,
} from '../../../../../../redux/slices/calendarSlice';
import {
  to12Hour,
  isUserAttending,
  buildRsvpData,
} from '../../../../../../util/helpers';
import EventIcon from '@mui/icons-material/Event';
import ScheduleIcon from '@mui/icons-material/Schedule';
import MyLocationIcon from '@mui/icons-material/MyLocation';
import NotesIcon from '@mui/icons-material/Notes';
import GroupAddIcon from '@mui/icons-material/GroupAdd';
import EditIcon from '@mui/icons-material/Edit';
import dayjs from 'dayjs';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import EventSummaryHeader from '../EventSummaryHeader';
import TextInput from '../../../../../../components/TextInput';
import IconBtn from '../../../../../../components/IconBtn';
import Button from '../../../../../../components/Button';
dayjs.extend(isSameOrBefore);
dayjs.extend(isSameOrAfter);

const GuestRsvpGroup = ({
  rsvp,
  file,
  preview,
  cropped,
  cropperRef,
  onFileChange,
  onCrop,
  onAddMemory,
}) => {
  const { activeUser } = useSelector((state) => state.user);
  const { selectedEvent, headcount, calendarSuccess, calendarErrors } =
    useSelector((state) => state.calendar);
  const [show, setShow] = useState(false);
  const dispatch = useDispatch();
  const currentDate = dayjs();
  const eventIsPast = currentDate?.isAfter(dayjs(selectedEvent?.date));
  const eventIsFuture = currentDate?.isBefore(dayjs(selectedEvent?.date));
  const isAttending = isUserAttending(selectedEvent, activeUser);
  const myRsvp = activeUser?._id
    ? selectedEvent?.attendees.find((item) => item._id === activeUser?._id)
    : undefined;
  const rsvpMessage = `${activeUser?.firstName}, you are all set! We have received your RSVP and can't wait to see you${
    myRsvp?.headcount === 1
      ? '!'
      : ` and your ${myRsvp?.headcount === 2 ? 'guest' : `${myRsvp?.headcount - 1} guests`}!`
  }`;

  const handleFocus = () => {
    dispatch(clearCalendarErrors());
  };

  const isSubmitDisabled = () => {
    if (!isAttending) return !headcount;
  };

  const handleEditClick = () => {
    setShow(true);
    const rsvpData = {
      ...selectedEvent,
      rsvpUser: activeUser?._id,
    };
    dispatch(setSelectedEvent(rsvpData));
  };

  const handleChange = (e) => {
    dispatch(setHeadcount(e.target.value));
  };

  const handleSubmit = () => {
    const sharedArgs = {
      selectedEvent,
      headcount,
      ...(isAttending && !show && { cancel: true }),
    };
    dispatch(processRsvp(buildRsvpData(sharedArgs)));
    setShow(false);
  };

  const handleShow = useCallback(() => {
    if (calendarSuccess === 'Your RSVP has been updated!') {
      setTimeout(() => {
        dispatch(clearCalendarSuccess());
      }, 500);
    }
  }, [dispatch, calendarSuccess]);

  useEffect(() => {
    handleShow();
  }, [handleShow]);

  return (
    <section className='rsvp-container'>
      <EventSummaryHeader selectedEvent={selectedEvent} />
      <section className='detail-section'>
        <EventIcon className='icon space' />
        <h5>{dayjs(selectedEvent?.date).format('dddd, MMMM DD')}</h5>
      </section>
      <section className='detail-section'>
        <ScheduleIcon className='icon space' />
        <h5>{to12Hour(selectedEvent?.time)}</h5>
      </section>
      <section className='detail-section'>
        <MyLocationIcon className='icon space' />
        <h5>{selectedEvent?.location}</h5>
      </section>
      <section className='detail-section'>
        <NotesIcon className='icon space' />
        <h6>{selectedEvent?.notes || 'No notes!'}</h6>
      </section>

      {/* {isAttending && eventIsPast && (
        <>
          <h5 textAlign='center'>
            Hello, {activeUser?.firstName}! We hope you enjoyed{' '}
            {selectedEvent?.type}! If you took any photos, feel free to upload
            them below.
          </h5>
          <div className='detail-section alt'>
            <MuiFileInput
              placeholder='Click to Upload Memory'
              size='small'
              margin='dense'
              variant='standard'
              fullWidth
              value={file}
              onChange={onFileChange}
            />
            <div className='image-preview-container'>
              {preview && (
                <Cropper
                  src={preview}
                  initialAspectRatio={16 / 9}
                  guides={false}
                  background={false}
                  crop={onCrop}
                  ref={cropperRef}
                />
              )}
            </div>
            <Button disabled={!cropped} onClick={onAddMemory}>
              Create Memory
            </Button>
          </div>
        </>
      )} */}

      {(!isAttending || (isAttending && show)) && (
        <>
          <h4 style={{ textAlign: 'center' }}>
            Hello, {activeUser?.firstName}! How many in your party?
          </h4>
          <TextInput
            style={{ marginTop: '15px' }}
            leftIcon={<GroupAddIcon className='icon' />}
            disabled={
              !selectedEvent ||
              (selectedEvent?.isPublic && !selectedEvent?.rsvpOpen)
            }
            placeholder={
              !selectedEvent?.rsvpOpen ? 'RSVP Currently Closed' : 'Headcount'
            }
            value={headcount}
            onChange={handleChange}
            onFocus={handleFocus}
            error={calendarErrors?.headcount}
          />
        </>
      )}
      {isAttending && eventIsFuture && !show && (
        <Stack
          direction='row'
          sx={{
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            textAlign: 'center',
          }}
        >
          <h4>{rsvpMessage}</h4>
          <IconBtn
            tooltip='Update Headcount'
            placement='top'
            onClick={handleEditClick}
          >
            <EditIcon htmlColor='steelblue' />
          </IconBtn>
        </Stack>
      )}
      <div className='event-action-container'>
        <Button
          disabled={isSubmitDisabled()}
          btnClass='event-submit-btn'
          onClick={handleSubmit}
        >
          {isAttending && !show ? 'Cancel RSVP' : 'Submit'}
        </Button>
      </div>
    </section>
  );
};

export default GuestRsvpGroup;
