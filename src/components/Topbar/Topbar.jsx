import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';
import { Avatar, IconButton, Stack } from '@mui/material';
import { setTheme, setMenuOpen } from '../../redux/slices/appSlice';
import { logout } from '../../redux/slices/userSlice';
import MenuIcon from '@mui/icons-material/Menu';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import HomeIcon from '@mui/icons-material/Home';
import LogoutIcon from '@mui/icons-material/Logout';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import Switch from '../Switch';
import './topbar.scss';

const Topbar = () => {
  const { theme, menuOpen } = useSelector((state) => state.app);
  const { activeUser } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const location = useLocation();

  const path = location.pathname.split('/')[1];

  const handleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    dispatch(setTheme(newTheme));
  };

  const handleMenu = () => {
    dispatch(setMenuOpen(!menuOpen));
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <nav
      id='topbar'
      className={`toolbar${activeUser ? ' user-view' : menuOpen ? ' active' : ''}${theme === 'dark' ? ` ${theme}` : ''}`}
    >
      <section className='user'>
        {activeUser ? (
          <>
            <h6 className='greeting responsive-h6'>
              Hello, {activeUser?.firstName}
            </h6>
            <Link to={activeUser?.firstLogin ? '/create-profile' : '/profile'}>
              <IconButton className='avatar'>
                {activeUser?.profilePic ? (
                  <Avatar
                    alt={activeUser?.firstName + ' ' + activeUser?.lastName}
                    src={activeUser?.profilePic}
                    sx={{ width: 30, height: 30 }}
                  />
                ) : (
                  <AccountCircleIcon className='profile-icon white-txt' />
                )}
              </IconButton>
            </Link>
          </>
        ) : (
          <IconButton onClick={handleMenu}>
            <MenuIcon className='topbar-icon' />
          </IconButton>
        )}
      </section>
      <section>
        <h3 className='brand'>Let's Do Something!</h3>
      </section>
      <section className='user-actions'>
        {activeUser && (
          <>
            <Link to={activeUser?.firstLogin ? '/create-profile' : '/'}>
              <HomeIcon htmlColor='dodgerblue' />
            </Link>
            <Link to='/' onClick={handleLogout}>
              <LogoutIcon htmlColor='red' />
            </Link>
          </>
        )}
        {activeUser && path === 'profile' && (
          <Stack direction='row' alignItems='center'>
            <LightModeIcon />
            <Switch
              checked={theme === 'light' ? false : true}
              onChange={handleTheme}
            />
            <DarkModeIcon />
          </Stack>
        )}
      </section>
    </nav>
  );
};

export default Topbar;
