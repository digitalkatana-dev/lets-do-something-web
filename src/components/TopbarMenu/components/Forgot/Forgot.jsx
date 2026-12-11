import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setMenuView } from '../../../../redux/slices/appSlice';
import { setEmail, clearUserErrors } from '../../../../redux/slices/userSlice';
import HelpOutlineIcon from '@mui/icons-material/HelpOutlineOutlined';
import TextInput from '../../../TextInput';
import Button from '../../../Button';

const Forgot = () => {
  const { email, userErrors } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const handleFocus = () => {
    dispatch(clearUserErrors());
  };

  const handleChange = (e) => {
    dispatch(setEmail(e.target.value));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  const handleLogin = () => {
    dispatch(setMenuView('login'));
  };

  return (
    <>
      <section>
        <h2>Forgot Password</h2>
        <HelpOutlineIcon htmlColor='steelblue' fontSize='large' />
      </section>
      <section>
        <h6 className='desc'>
          A link to reset your password will be sent to the email address
          associated with your account.
        </h6>
      </section>
      <form onSubmit={handleSubmit}>
        <TextInput
          center
          type='email'
          placeholder='Email'
          value={email}
          onFocus={handleFocus}
          onChange={handleChange}
          error={userErrors?.email}
          helperText={userErrors?.email}
        />
        <Button type='submit'>Submit</Button>
      </form>
      <h6>
        Need to log in? Click{' '}
        <span className='link' onClick={handleLogin}>
          here
        </span>
        .
      </h6>
    </>
  );
};

export default Forgot;
