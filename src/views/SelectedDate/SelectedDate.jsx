import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  clearSelectedDay,
  setEventTime,
  cancelDay,
} from '../../redux/slices/calendarSlice';
import { filterDayEvents } from '../../util/helpers';
import CloseIcon from '@mui/icons-material/Close';
import dayjs from 'dayjs';
import EventList from './components/EventList';
import EventDetails from './components/EventDetails';
import IconBtn from '../../components/IconBtn';
import './selectedDate.scss';

const SelectedDate = () => {
  const { daySelected, allEvents } = useSelector((state) => state.calendar);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const date = dayjs(daySelected).format('ddd, MMM DD YYYY');
  const dayEvents = useMemo(
    () => filterDayEvents({ allEvents, date }),
    [allEvents, date],
  );

  const handleClose = () => {
    navigate('/');
    setTimeout(() => {
      dispatch(cancelDay());
    }, 500);
  };

  useEffect(() => {
    return () => {
      dispatch(cancelDay());
    };
  }, [dispatch]);

  return (
    <div id='selected-date'>
      <header>
        <h3>{date}</h3>
        <IconBtn onClick={handleClose}>
          <CloseIcon className='icon' />
        </IconBtn>
      </header>
      <section className='selected-day-content'>
        {dayEvents.length > 0 && <EventList dayEvents={dayEvents} />}
        <EventDetails />
      </section>
    </div>
  );
};

export default SelectedDate;
