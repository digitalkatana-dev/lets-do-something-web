import { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setMenuOpen, setMenuView } from '../../redux/slices/appSlice';
import { clearUserSuccess } from '../../redux/slices/userSlice';
import Paper from '../Paper';
import Auth from './components/Auth';
import Forgot from './components/Forgot';
import './menu.scss';

const TopbarMenu = () => {
  const { theme, menuOpen, menuView } = useSelector((state) => state.app);
  const { userSuccess } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const handleLoginSuccess = useCallback(() => {
    if (userSuccess === 'auth') {
      dispatch(setMenuOpen(false));
      setTimeout(() => {
        dispatch(clearUserSuccess());
        dispatch(setMenuView('login'));
      }, 5000);
    }
  }, [userSuccess, dispatch]);

  useEffect(() => {
    handleLoginSuccess();
  }, [handleLoginSuccess]);

  return (
    <Paper
      className={`menu${menuOpen ? ' active' : ''}${theme === 'dark' ? ` &{theme}` : ''}`}
      elevation={5}
    >
      {menuView === 'login' ? <Auth /> : menuView === 'forgot' && <Forgot />}
    </Paper>
  );
};

export default TopbarMenu;
