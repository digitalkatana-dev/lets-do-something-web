import { useSelector } from 'react-redux';
import MonthGrid from '../MonthGrid';
import Day from '../Day';

const Month = () => {
  const currentMonth = useSelector((state) => state.calendar.currentMonth);

  return (
    <div className='month'>
      <MonthGrid
        weeks={currentMonth}
        renderDay={(day, rowIdx) => (
          <Day key={day} day={day} rowIdx={rowIdx} size='lg' />
        )}
      />
    </div>
  );
};

export default Month;
