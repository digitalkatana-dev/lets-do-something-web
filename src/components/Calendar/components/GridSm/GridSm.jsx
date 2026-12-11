import { useDispatch, useSelector } from 'react-redux';
import { Grid } from '@mui/material';
import { setMonthIndexSmall } from '../../../../redux/slices/calendarSlice';
import dayjs from 'dayjs';
import Day from '../Day';
import MonthGrid from '../MonthGrid';
import NavArrows from '../NavArrows';
import './gridSm.scss';

const GridSm = () => {
  const { monthIndexSmall, currentMonthSmall } = useSelector(
    (state) => state.calendar,
  );
  const title = dayjs(new Date(dayjs().year(), monthIndexSmall)).format(
    'MMMM YYYY',
  );
  const dispatch = useDispatch();

  const handlePrevMonth = () => {
    dispatch(setMonthIndexSmall(monthIndexSmall - 1));
  };

  const handleNextMonth = () => {
    dispatch(setMonthIndexSmall(monthIndexSmall + 1));
  };

  return (
    <div id='grid-sm'>
      <header className='head-sm'>
        <p>{title}</p>
        <NavArrows leftClick={handlePrevMonth} rightClick={handleNextMonth} />
      </header>
      <Grid container columns={7}>
        {currentMonthSmall[0].map((day) => (
          <Grid size={{ xs: 1 }} key={day} className='label'>
            <span>{dayjs(day).format('dd').charAt(0)}</span>
          </Grid>
        ))}
      </Grid>
      <MonthGrid
        weeks={currentMonthSmall}
        renderDay={(day) => <Day key={day} day={day} size='sm' />}
      />
    </div>
  );
};

export default GridSm;
