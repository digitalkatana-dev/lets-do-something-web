import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Stack } from '@mui/material';
import { setTheme } from '../../../../redux/slices/appSlice';
import { clearUserSuccess } from '../../../../redux/slices/userSlice';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import PhotoCameraIcon from '@mui/icons-material/PhotoCameraOutlined';
import './user.scss';
import IconBtn from '../../../../components/IconBtn';
import Switch from '../../../../components/Switch';

const User = () => {
  const { theme } = useSelector((state) => state.app);
  const { activeUser, userSuccess } = useSelector((state) => state.user);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogType, setDialogType] = useState('profile');
  const dispatch = useDispatch();

  const handleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    dispatch(setTheme(newTheme));
  };

  const handleDialogToggle = () => {
    setDialogOpen(!dialogOpen);
  };

  const handleCover = () => {
    setDialogType('cover');
    handleDialogToggle();
  };

  const handleProfile = () => {
    setDialogType('profile');
    handleDialogToggle();
  };

  const handleSuccess = useCallback(() => {
    if (userSuccess === 'profile_update') {
      setDialogOpen(false);
      setTimeout(() => {
        dispatch(clearUserSuccess());
      }, 3000);
    }
  }, [userSuccess, dispatch]);

  useEffect(() => {
    handleSuccess();
  }, [handleSuccess]);

  return (
    <div id='user'>
      <div className='header-container'>
        <section className='cover-photo-section'>
          <div className='cover-photo-container'>
            {activeUser?.coverPhoto && (
              <img src={activeUser?.coverPhoto} alt='cover' />
            )}
            <IconBtn className='cover-photo-btn' onClick={handleCover}>
              <PhotoCameraIcon className='btn-icon' />
            </IconBtn>
          </div>
          <div className='user-identity-container'>
            <div className='user-image-container'>
              <img src={activeUser?.profilePic} alt='avatar' />
              <IconBtn className='profile-pic-btn' onClick={handleProfile}>
                <PhotoCameraIcon className='btn-icon' />
              </IconBtn>
            </div>
            <span className='full-name'>
              {`${activeUser?.firstName} ${activeUser?.lastName}`}
            </span>
          </div>
        </section>
        <section className='user-theme'>
          <LightModeIcon />
          <Switch
            checked={theme === 'light' ? false : true}
            onChange={handleTheme}
          />
          <DarkModeIcon />
        </section>
        <section className='user-details-section'></section>
      </div>
    </div>
  );
};

export default User;
