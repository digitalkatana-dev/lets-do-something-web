import { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setCurrentMonthSmall } from '../../../../redux/slices/calendarSlice';
import ActionBtn from '../../../ActionBtn';
import GridSm from '../GridSm';
import './side.scss';

const Sidebar = () => {
  const { daySelected, selectedEvent, monthIndexSmall } = useSelector(
    (state) => state.calendar,
  );
  const dispatch = useDispatch();
  const hasDay = Boolean(daySelected);
  const hasEvent = Boolean(selectedEvent);

  const handleUpdateCurrentMonthSmall = useCallback(() => {
    dispatch(setCurrentMonthSmall(monthIndexSmall));
  }, [monthIndexSmall, dispatch]);

  useEffect(() => {
    handleUpdateCurrentMonthSmall();
  }, [handleUpdateCurrentMonthSmall]);

  return (
    <section id='sidebar'>
      <ActionBtn
        disabled={!hasDay}
        className='action-btn'
        label={hasEvent ? 'RSVP' : 'Create'}
      />
      <GridSm />
    </section>
  );
};

export default Sidebar;
