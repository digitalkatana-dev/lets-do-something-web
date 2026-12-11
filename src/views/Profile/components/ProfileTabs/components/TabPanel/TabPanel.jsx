import { useDispatch } from 'react-redux';
import { Box, Typography } from '@mui/material';
import { addRemoveFriend } from '../../../../../../redux/slices/userSlice';
import EventTemplate from '../../../../../../components/EventTemplate';
import UserTemplate from '../../../../../../components/UserTemplate';
import SearchTab from '../SearchTab';

const TabPanel = ({ children, index, value, type, ...other }) => {
  const dispatch = useDispatch();

  const handleRemoveFriend = (id) => {
    dispatch(addRemoveFriend(id));
  };
  return (
    <div
      role='tabpanel'
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
      {...other}
      style={{ height: 'calc(100% - 129px)', overflowY: 'auto' }}
    >
      {value === index && (
        <>
          {type === 'search' ? (
            <SearchTab />
          ) : (
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                padding: '10px',
                paddingBottom: 0,
              }}
            >
              {type === 'friend'
                ? children?.map((item) => (
                    <UserTemplate
                      key={item._id}
                      data={item}
                      type='profile'
                      onClick={() => handleRemoveFriend(item._id)}
                    />
                  ))
                : (type === 'profile-host' || type === 'profile-attend') &&
                  children.map((item) => (
                    <EventTemplate key={item._id} data={item} type={type} />
                  ))}
              {children.length === 0 && (
                <Typography className='empty-tab'>Nothing to Show!</Typography>
              )}
            </Box>
          )}
        </>
      )}
    </div>
  );
};

export default TabPanel;
