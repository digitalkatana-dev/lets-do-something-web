import { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Avatar,
  Box,
  ListItem,
  ListItemAvatar,
  ListItemText,
  MenuItem,
  Stack,
} from '@mui/material';
import {
  setSelectedFriend,
  addRemoveFriendGuestList,
  invitationHandler,
  setInvitedGuestInput,
} from '../../../../../../../../redux/slices/calendarSlice';
import { createDisplayList } from '../../../../../../../../util/helpers';
import AddBoxIcon from '@mui/icons-material/AddBox';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import SendToMobileIcon from '@mui/icons-material/SendToMobile';
import TextInput from '../../../../../../../../components/TextInput';
import IconBtn from '../../../../../../../../components/IconBtn';
import UserTemplate from '../../../../../../../../components/UserTemplate';

const InviteTab = () => {
  const { activeUser, allUsers } = useSelector((state) => state.user);
  const { selectedEvent, selectedFriend, invitedGuestInput, invitedGuests } =
    useSelector((state) => state.calendar);
  const displayList = useMemo(
    () => createDisplayList({ invitedGuests, allUsers }),
    [invitedGuests, allUsers],
  );
  const dispatch = useDispatch();

  const hanleChange = (e) => {
    dispatch(setInvitedGuestInput(e.target.value));
  };

  const handleSelectFriend = (value) => {
    dispatch(setSelectedFriend(value));
  };

  const handleAddSelected = () => {
    if (selectedEvent) {
      const data = {
        eventId: selectedEvent._id,
        guest: selectedFriend?._id,
      };
      dispatch(invitationHandler(data));
    } else {
      let data;

      if (selectedFriend) {
        data = selectedFriend;
      } else {
        data = { _id: invitedGuestInput };
      }

      dispatch(addRemoveFriendGuestList(data));
    }
  };

  const handleGuestInvitation = (guest) => {
    if (selectedEvent) {
      const data = {
        eventId: selectedEvent._id,
        guest: guest._id,
      };
      dispatch(invitationHandler(data));
    } else {
      dispatch(addRemoveFriendGuestList(guest));
    }
  };

  return (
    <main className='invite-tab'>
      {activeUser?.friends?.length > 0 && (
        <section className='detail-section alt'>
          <div className='input-btn-row'>
            <TextInput
              select
              label='Friends'
              fullWidth
              value={selectedFriend ? selectedFriend : ''}
              onChange={(e) => handleSelectFriend(e.target.value)}
            >
              {activeUser?.friends?.map((item) => (
                <MenuItem key={item._id} value={item}>
                  <Stack direction='row' sx={{ alignItems: 'center' }}>
                    <ListItemAvatar>
                      <Avatar
                        src={
                          item.profilePic ||
                          'https://dosomething-backend.onrender.com/api/assets/avatars/avatar_26.jpg'
                        }
                        alt='guest'
                      />
                    </ListItemAvatar>
                    <ListItemText>
                      {item.firstName + ' ' + item.lastName}
                    </ListItemText>
                  </Stack>
                </MenuItem>
              ))}
            </TextInput>
            <IconBtn
              tooltip='Invite Friend'
              placement='top'
              disabled={!selectedFriend}
              onClick={handleAddSelected}
            >
              <AddBoxIcon
                className={`add-icon${!selectedFriend ? ' disabled' : ''}`}
              />
            </IconBtn>
          </div>
        </section>
      )}
      <section className='detail-section alt'>
        <div className='input-btn-row'>
          <TextInput
            label='Invite Guests'
            placeholder='Email of Phone'
            variant='standard'
            value={invitedGuestInput}
            fullWidth
            leftIcon={<PersonAddIcon className='icon' />}
            onChange={hanleChange}
          />
          <IconBtn
            tooltip='Add Guest'
            placement='top'
            disabled={!invitedGuestInput}
            onClick={handleAddSelected}
          >
            <AddBoxIcon
              className={`add-icon${!invitedGuestInput ? ' disabled' : ''}`}
            />
          </IconBtn>
        </div>
      </section>
      <section className='guest-list-container'>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            marginTop: '15px',
            padding: '0 5px',
          }}
        >
          {selectedEvent && (
            <ListItem disablePadding className='invited-guests'>
              <ListItemText secondary='Invited Guests' />
              <IconBtn
                disabled={invitedGuests.length <= 0}
                tooltip='Send Reminders'
                placement='top'
              >
                <SendToMobileIcon htmlColor='steelblue' />
              </IconBtn>
            </ListItem>
          )}
          {displayList.length > 0 &&
            displayList.map((guest) =>
              typeof guest === 'string' ? (
                <UserTemplate
                  key={guest}
                  data={guest}
                  type='invite'
                  onClick={() => handleGuestInvitation(guest)}
                />
              ) : (
                <UserTemplate
                  key={guest?._id}
                  data={guest}
                  type='invite'
                  onClick={() => handleGuestInvitation(guest)}
                />
              ),
            )}
        </Box>
      </section>
    </main>
  );
};

export default InviteTab;
