import React from 'react';
import { useSelector } from 'react-redux';
import { tagStyle, to12Hour } from '../../../../../../util/helpers';
import { labelClasses } from '../../../../../../util/data';
import CelebrationIcon from '@mui/icons-material/Celebration';
import EventIcon from '@mui/icons-material/Event';
import ScheduleIcon from '@mui/icons-material/Schedule';
import MyLocationIcon from '@mui/icons-material/MyLocation';
import NotesIcon from '@mui/icons-material/EditNote';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import CheckIcon from '@mui/icons-material/Check';
import GroupAddIcon from '@mui/icons-material/GroupAdd';
import dayjs from 'dayjs';
import TextInput from '../../../../../../components/TextInput';
import SignInPrompt from '../SignInPrompt/SignInPrompt';
import EventSummaryHeader from '../EventSummaryHeader';

const UnauthenticatedView = () => {
  const { selectedEvent, daySelected, selectedLabel } = useSelector(
    (state) => state.calendar,
  );

  return (
    <section className='unauthenticated'>
      {!selectedEvent ? (
        <>
          <section className='detail-section alt'>
            <TextInput
              select
              disabled
              variant='standard'
              label='Event Type'
              leftIcon={<CelebrationIcon className='icon' />}
              fullWidth
            />
          </section>
          <section className='detail-section'>
            <EventIcon className='icon space' />
            <h4>{dayjs(daySelected)?.format('dddd, MMMM DD')}</h4>
          </section>
          <SignInPrompt icon={ScheduleIcon} selectedEvent={selectedEvent} />
          <SignInPrompt icon={MyLocationIcon} selectedEvent={selectedEvent} />
          <SignInPrompt icon={NotesIcon} selectedEvent={selectedEvent} />
          <section className='detail-section'>
            <BookmarkBorderIcon className='icon space' />
            <div className='tag-swatch'>
              {labelClasses.map((item, idx) => (
                <span key={idx} style={tagStyle(item)}>
                  {selectedLabel === item && <CheckIcon fontSize='4' />}
                </span>
              ))}
            </div>
          </section>
        </>
      ) : (
        <>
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
          <SignInPrompt icon={NotesIcon} selectedEvent={selectedEvent} />
          <SignInPrompt icon={GroupAddIcon} selectedEvent={selectedEvent} />
        </>
      )}
    </section>
  );
};

export default UnauthenticatedView;
