import { useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FormControl, InputAdornment, TextField } from '@mui/material';
import {
  userSearch,
  addRemoveFriend,
  clearSearchResults,
} from '../../../../../../redux/slices/userSlice';
import SearchIcon from '@mui/icons-material/Search';
import './search.scss';
import UserTemplate from '../../../../../../components/UserTemplate';

const SearchTab = () => {
  const { searchResults } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const timerRef = useRef(null);

  const handleFocus = () => {
    const searchInput = document.getElementById('search-box');
    dispatch(clearSearchResults());
    searchInput.value = '';
  };

  const handleChange = (e) => {
    const inputValue = e.target.value;
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      if (inputValue.trim() === '') {
        dispatch(clearSearchResults());
      } else {
        dispatch(userSearch(inputValue.trim()));
      }
    }, 1000);
  };

  const handleAddRemoveFriend = (id) => {
    dispatch(addRemoveFriend(id));
  };

  return (
    <div id='search'>
      <div className='search-bar-container'>
        <FormControl variant='standard' fullWidth>
          <TextField
            id='search-box'
            type='text'
            placeholder='Search for your friends!'
            size='small'
            margin='dense'
            fullWidth
            onFocus={handleFocus}
            onChange={handleChange}
            inputprops={{
              startAdornment: (
                <InputAdornment position='start'>
                  <SearchIcon className='search-icon' />
                </InputAdornment>
              ),
            }}
          />
        </FormControl>
      </div>
      <div className='search-results-container'>
        {searchResults.length > 0 &&
          searchResults.map((item) => (
            <UserTemplate
              key={item._id}
              data={item}
              type='search'
              onClick={() => handleAddRemoveFriend(item._id)}
            />
          ))}
      </div>
    </div>
  );
};

export default SearchTab;
