import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setDaySelected } from '../../../../redux/slices/calendarSlice';

// Returns a click handler that selects a day and opens the day view.
const useSelectDay = (day) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return () => {
    dispatch(setDaySelected({ day }));
    navigate('/selected-day');
  };
};

export default useSelectDay;
