import { useDispatch, useSelector } from 'react-redux';
import {
  setMonthIndex,
  setMonthIndexSmall,
} from '../../../../redux/slices/calendarSlice';
import dayjs from 'dayjs';
import Button from '../../../Button';
import NavArrows from '../NavArrows';
import './head.scss';

const Head = () => {
  const { monthIndex } = useSelector((state) => state.calendar);
  const dispatch = useDispatch();

  const handlePrevMonth = () => {
    dispatch(setMonthIndex(monthIndex - 1));
  };

  const handleNextMonth = () => {
    dispatch(setMonthIndex(monthIndex + 1));
  };

  const handleToday = () => {
    dispatch(setMonthIndex(dayjs().month()));
    dispatch(setMonthIndexSmall(dayjs().month()));
  };

  return (
    <section id='cal-head'>
      <img src='calendar-logo.png' alt='' className='icon' />
      <h4>Event Calendar</h4>
      <Button btnClass='today-btn' onClick={handleToday}>
        Today
      </Button>
      <NavArrows leftClick={handlePrevMonth} rightClick={handleNextMonth} />
      <h5>{dayjs(new Date(dayjs().year(), monthIndex)).format('MMMM YYYY')}</h5>
    </section>
  );
};

export default Head;
