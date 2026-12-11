import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { handleDateSort } from '../../util/helpers';
import './profile.scss';
import Paper from '../../components/Paper';
import User from './components/User';
import Events from './components/ProfileTabs';
import Friends from './components/ProfileTabs';
import Footer from '../../components/Footer';

const Profile = () => {
  const { activeUser } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const tab1data = handleDateSort(activeUser?.myEvents);
  const tab2data = handleDateSort(activeUser?.eventsAttending);

  return (
    <div id='profile'>
      <Paper id='profile-paper' elevation={10}>
        <div className='greeting-container'>
          <h4>Welcome Back {activeUser?.firstName}! 👋</h4>
        </div>
        <User />
        <Events tab1data={tab1data} tab2data={tab2data} type='events' />
        <Friends tab1data={activeUser?.friends} type='friends' />
      </Paper>
      <Footer />
    </div>
  );
};

export default Profile;
