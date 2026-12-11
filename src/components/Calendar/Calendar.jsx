import { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  setCurrentMonth,
  getAllEvents,
} from '../../redux/slices/calendarSlice';
import Head from './components/Head';
import Sidebar from './components/Sidebar';
import Month from './components/Month';
import './calendar.scss';

const Calendar = () => {
  const { activeUser } = useSelector((state) => state.user);
  const { monthIndex } = useSelector((state) => state.calendar);
  const dispatch = useDispatch();

  const updateAllEvents = useCallback(() => {
    !activeUser && dispatch(getAllEvents());
  }, [dispatch, activeUser]);

  const updateCurrnentMonth = useCallback(() => {
    dispatch(setCurrentMonth(monthIndex));
  }, [monthIndex, dispatch]);

  useEffect(() => {
    updateAllEvents();
  }, [updateAllEvents]);

  useEffect(() => {
    updateCurrnentMonth();
  }, [updateCurrnentMonth]);

  return (
    <div id='calendar'>
      <Head />
      <section className='content-wrapper'>
        <Sidebar />
        <Month />
      </section>
    </div>
  );
};

export default Calendar;
