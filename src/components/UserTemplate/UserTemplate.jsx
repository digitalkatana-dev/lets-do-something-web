import React from 'react';
import { useSelector } from 'react-redux';
import './userTemplate.scss';
import Paper from '../../components/Paper';
import Button from '../../components/Button';

const UserTemplate = ({ data, type, onClick }) => {
  const { activeUser } = useSelector((state) => state.user);
  const displayName =
    typeof data === 'string' ? data : `${data.firstName} ${data.lastName}`;
  const imgSrc =
    typeof data === 'string'
      ? 'https://dosomething-backend.onrender.com/api/assets/avatars/avatar_26.jpg'
      : data?.profilePic;
  const isFriend =
    typeof data !== 'string'
      ? activeUser?.friends.some((item) => item._id === data?._id)
      : false;

  let buttonText;

  if (type === 'invite') {
    buttonText = 'Remove Guest';
  } else if (type === 'profile' || isFriend) {
    buttonText = 'Remove Friend';
  } else if (type === 'search') {
    buttonText = 'Add Friend';
  }

  return (
    <Paper className='user-template' elevation={5}>
      <div className='user-image-container'>
        <div className='user-image'>
          <img src={imgSrc} alt={displayName} />
        </div>
      </div>
      <div className='user-details-container'>{displayName}</div>
      <div className='user-action-container'>
        <Button type='button' onClick={onClick}>
          {buttonText}
        </Button>
      </div>
    </Paper>
  );
};

export default UserTemplate;
