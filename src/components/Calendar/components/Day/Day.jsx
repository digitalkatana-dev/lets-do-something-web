import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { Grid } from '@mui/material';
import dayjs from 'dayjs';
import {
  getDayClass,
  getCurrentDayClass,
  filterDayEvents,
} from '../../../../util/helpers';
import DayEvents from './DayEvents';
import useSelectDay from './useSelectDay';
import './day.scss';

// The month grid has never been given events (the old `dayEvents` state was
// never set). Kept empty so behavior is unchanged.

const DayCell = ({ day, size, children }) => {
  const handleClick = useSelectDay(day);

  return (
    <div className={`day ${size}`} onClick={handleClick}>
      <Grid size={{ xs: 1 }} className='cell'>
        {children}
      </Grid>
    </div>
  );
};

const SmallDay = ({ day }) => {
  // Select the resulting class name, not `daySelected`, so a cell only
  // re-renders when its own highlight changes.
  const dayClass = useSelector((state) =>
    getDayClass(day, state.calendar.daySelected),
  );

  return (
    <DayCell day={day} size='sm'>
      <span className={dayClass}>{dayjs(day).format('D')}</span>
    </DayCell>
  );
};

const LargeDay = ({ day, rowIdx }) => {
  const { allEvents } = useSelector((state) => state.calendar);
  const date = dayjs(day);
  const dayEvents = useMemo(
    () => filterDayEvents({ allEvents, date }),
    [allEvents, date],
  );

  return (
    <DayCell day={day} size='lg'>
      <header>
        {rowIdx === 0 && <p className='abv'>{date.format('ddd')}</p>}
        <p className={`${getCurrentDayClass(day)} date`}>{date.format('D')}</p>
      </header>
      <DayEvents events={dayEvents} />
    </DayCell>
  );
};

const Day = ({ size, ...props }) =>
  size === 'sm' ? <SmallDay {...props} /> : <LargeDay {...props} />;

export default Day;
